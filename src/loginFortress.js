import { PREVIEW_ORIGIN, resolveFeature } from './siteFeatures.js';
import './loginFortress.css';

const FEATURE = 'login-fortress';
const CHANNEL = 'https://www.youtube.com/@orzelbialyfirstofight';
const settings = {};
const VIDEO_ID = /^[\w-]{11}$/;
const VIDEO_CATALOG_KEY = 'orzel:login-video-catalog';
const LAST_DRAW_KEY = 'orzel:login-last-video-draw';
const FALLBACK_VIDEOS = [
  { id: 'e1OtqZkhExA', title: 'Fly High, White Eagle!', duration: '6:48' },
  { id: 'q5ymTOZ7T-E', title: 'The Cruma Boys in action! OrzełBiały', duration: '10:47' },
  { id: 'No6cJO1LPyc', title: 'Baium · Stop Party', duration: '16:00' },
  { id: 'wZSEfBhp_FU', title: 'Boyz n the Cruma!', duration: '11:56' },
  { id: 'DG_08uqm99M', title: 'Regular everyday PvP :)', duration: '5:20' },
  { id: 'rgdt3eTrVOI', title: 'Sailren', duration: '8:16' },
  { id: 'ivx0C58AeOI', title: 'Daily PvP', duration: '5:45' },
  { id: '3976nI5MtJU', title: 'PvP · Salutuj', duration: '12:43' },
  { id: 'qhvhGHWpUU0', title: 'Another boring day', duration: '12:18' },
  { id: 'I9i1s9iXjyM', title: 'Yarger - Sekciarz', duration: '2:31' },
];

const COPY = {
  pl: {
    recruit: 'Dołącz do Orła Białego',
    invitation: 'Grasz na Eternal x10 i szukasz stałej ekipy? W Orle Białym gramy razem na PvP, siege i epikach, a między akcjami spotykamy się na Discordzie. Jeśli lubisz grać zespołowo i można na Tobie polegać, odezwij się. Napisz, jaką klasą grasz i kiedy zwykle jesteś online. Resztę obgadamy na Discordzie albo w grze.',
    contact: 'Zgłoś się do klanu',
    discover: 'Poznaj klan',
    highlights: 'Zobacz nasze akcje',
    quickLinks: 'Na skróty',
    closeVideo: 'Zamknij odtwarzacz',
    films: 'Orły w akcji',
    channel: 'Wszystkie filmy na YouTube',
    approval: 'Nowe konto wymaga zatwierdzenia przez administrację.',
    watch: 'Oglądaj na YouTube',
  },
  en: {
    recruit: 'Join Orzeł Biały',
    invitation: 'Playing on Eternal x10 and looking for a regular group? We team up for PvP, sieges and epic bosses, and hang out on Discord between events. If you enjoy playing as a team and your party can count on you, get in touch. Tell us your class and when you’re usually online. We’ll chat on Discord or in-game.',
    contact: 'Apply to join',
    discover: 'Get to know the clan',
    highlights: 'Watch us in action',
    quickLinks: 'Quick links',
    closeVideo: 'Close player',
    films: 'Orzeł Biały in action',
    channel: 'All videos on YouTube',
    approval: 'New accounts require approval by a clan administrator.',
    watch: 'Watch on YouTube',
  },
};

function readSaved(key) {
  try {
    const value = JSON.parse(sessionStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function save(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The verified fallback pool also works without browser storage.
  }
}

function drawVideos(catalog, previousIds) {
  const unique = new Map(FALLBACK_VIDEOS.map(video => [video.id, video]));
  for (const video of catalog) {
    if (typeof video?.id === 'string' && VIDEO_ID.test(video.id) && typeof video.title === 'string' && video.title.trim()) {
      unique.set(video.id, { ...unique.get(video.id), id: video.id, title: video.title.trim() });
    }
  }

  const pool = [...unique.values()];
  for (let index = pool.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[other]] = [pool[other], pool[index]];
  }
  const selection = pool.slice(0, 3);
  if (selection.every(video => previousIds.includes(video.id))) {
    selection[2] = pool.find(video => !previousIds.includes(video.id)) ?? selection[2];
  }
  return selection;
}

async function updateVideoCatalog() {
  try {
    const response = await fetch('/api/youtube-videos', { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return;
    const { source, videos } = await response.json();
    // Search-based sources can mix in videos from other channels.
    if (['env-rss', 'youtube-rss', 'youtube-legacy-rss'].includes(source) && Array.isArray(videos) && videos.length) {
      save(VIDEO_CATALOG_KEY, videos.slice(0, 40));
    }
  } catch {
    // Keep using the saved catalog and verified fallback videos.
  }
}

function filmCard({ id, title, duration }) {
  const safeTitle = title.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  return `<article class="fortress-film">
    <button class="fortress-play" type="button" data-fortress-video="${id}" aria-label="${safeTitle}">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async">
      <span class="fortress-play-icon" aria-hidden="true">▶</span>
      ${duration ? `<span class="fortress-duration">${duration}</span>` : ''}
    </button>
    <h3>${safeTitle}</h3>
    <a class="fortress-watch" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" data-fortress-watch="${id}" data-fortress-copy="watch"></a>
  </article>`;
}

function playClip(button) {
  const id = button.dataset.fortressVideo;
  if (!VIDEO_ID.test(id)) return;
  const player = document.createElement('iframe');
  player.className = 'fortress-player';
  player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  player.title = button.getAttribute('aria-label');
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  return player;
}

function isFortressEnabled() {
  const selection = location.origin === PREVIEW_ORIGIN
    ? new URLSearchParams(location.search).get('feature')
    : undefined;
  return resolveFeature(FEATURE, settings, selection);
}

export function startFortressLanding() {
  function load() {
    if (isFortressEnabled()) {
      import('./landingPremium.js').catch(error => console.error('Login design failed to load', error));
    }
  }
  window.addEventListener('orzel:site-settings-applied', event => {
    Object.assign(settings, event.detail);
    load();
  });
  window.addEventListener('orzel:feature-changed', event => {
    settings[event.detail.key] = event.detail.value;
    load();
  });
  load();
}

export function installFortressLanding(layer, shell, authBox) {
  const banner = document.createElement('div');
  banner.className = 'fortress-banner';
  banner.setAttribute('aria-hidden', 'true');
  const crest = document.createElement('img');
  crest.alt = '';
  crest.width = 775;
  crest.height = 465;
  banner.append(crest);

  const approval = document.createElement('p');
  approval.className = 'fortress-approval';
  approval.dataset.fortressCopy = 'approval';
  approval.hidden = true;
  authBox.append(approval);

  const mediaTemplate = document.createElement('template');
  mediaTemplate.innerHTML = `<section class="fortress-content" hidden>
    <section class="fortress-recruit" aria-labelledby="fortressRecruitTitle">
      <div>
        <h2 tabindex="-1" id="fortressRecruitTitle" data-fortress-copy="recruit"></h2>
        <p data-fortress-copy="invitation"></p>
      </div>
      <button type="button" data-ob-recruit-write data-fortress-copy="contact"></button>
    </section>
    <section aria-labelledby="fortressFilmsTitle">
      <div class="fortress-films-heading">
        <h2 tabindex="-1" id="fortressFilmsTitle" data-fortress-copy="films"></h2>
        <a href="${CHANNEL}/videos" target="_blank" rel="noopener noreferrer" data-fortress-copy="channel"></a>
      </div>
      <div class="fortress-film-grid"></div>
    </section>
  </section>`;
  const content = mediaTemplate.content.firstElementChild;
  const quickLinks = document.createElement('nav');
  quickLinks.className = 'fortress-quick-links';
  quickLinks.innerHTML = `
    <button type="button" data-fortress-target="fortressRecruitTitle" data-fortress-copy="discover"></button>
    <button type="button" data-fortress-target="fortressFilmsTitle" data-fortress-copy="highlights"></button>`;
  quickLinks.addEventListener('click', event => {
    const button = event.target.closest('[data-fortress-target]');
    const heading = button && content.querySelector('#' + button.dataset.fortressTarget);
    if (!heading) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({
      block: 'start',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  });
  const recruitment = content.querySelector('.fortress-recruit');
  const videoGrid = content.querySelector('.fortress-film-grid');
  let recruitmentForm;
  let loginWasOpen = false;
  let lastDraw = readSaved(LAST_DRAW_KEY).slice(0, 3);
  let catalogRefresh;
  let activeVideo;

  function closeVideo(restoreFocus = false) {
    if (!activeVideo) return;
    const { frame, thumbnail } = activeVideo;
    frame.replaceWith(thumbnail);
    activeVideo = undefined;
    if (restoreFocus) thumbnail.focus({ preventScroll: true });
  }

  function openVideo(thumbnail) {
    const player = playClip(thumbnail);
    if (!player) return;
    closeVideo();
    const frame = document.createElement('div');
    frame.className = 'fortress-video-frame';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'fortress-video-close';
    close.dataset.fortressCopy = 'closeVideo';
    close.addEventListener('click', () => closeVideo(true));
    frame.append(player, close);
    thumbnail.replaceWith(frame);
    activeVideo = { frame, thumbnail };
    localize();
    close.focus({ preventScroll: true });
  }

  function rotateVideos() {
    closeVideo();
    const videos = drawVideos(readSaved(VIDEO_CATALOG_KEY), lastDraw);
    lastDraw = videos.map(video => video.id);
    save(LAST_DRAW_KEY, lastDraw);
    videoGrid.innerHTML = videos.map(filmCard).join('');
    localize();
    catalogRefresh ??= updateVideoCatalog().finally(() => { catalogRefresh = undefined; });
  }

  function syncLoginVideos() {
    const isOpen = layer.classList.contains('open') && content.isConnected;
    if (isOpen && !loginWasOpen) rotateVideos();
    if (!isOpen && loginWasOpen) closeVideo();
    loginWasOpen = isOpen;
  }

  function placeRecruitmentForm() {
    const form = authBox.querySelector(':scope > .ob-recruit-form-box');
    if (!form) return;
    recruitmentForm = form;
    recruitment.append(form);
  }

  const recruitmentObserver = new MutationObserver(placeRecruitmentForm);

  function localize() {
    const copy = document.documentElement.lang === 'en' ? COPY.en : COPY.pl;
    quickLinks.setAttribute('aria-label', copy.quickLinks);
    for (const element of [
      ...quickLinks.querySelectorAll('[data-fortress-copy]'),
      ...content.querySelectorAll('[data-fortress-copy]'),
    ]) {
      element.textContent = copy[element.dataset.fortressCopy];
    }
    approval.textContent = copy.approval;
  }

  function refresh() {
    const enabled = isFortressEnabled();
    layer.classList.toggle('ob-fortress', enabled);
    approval.hidden = !enabled;
    if (enabled === content.isConnected) return;
    content.hidden = !enabled;
    if (enabled) {
      localize();
      crest.src = shell.querySelector('.ob-gate-brand img').getAttribute('src');
      layer.prepend(banner);
      shell.querySelector('.ob-gate-brand').append(quickLinks);
      shell.querySelector('.ob-gate-grid').after(content);
      placeRecruitmentForm();
      recruitmentObserver.observe(authBox, { childList: true });
      syncLoginVideos();
    } else {
      loginWasOpen = false;
      closeVideo();
      quickLinks.remove();
      recruitmentObserver.disconnect();
      if (recruitmentForm) authBox.append(recruitmentForm);
      banner.remove();
      mediaTemplate.content.append(content);
    }
  }

  content.addEventListener('click', event => {
    const button = event.target.closest('[data-fortress-video]');
    if (button) openVideo(button);
  });
  content.addEventListener('keydown', event => {
    if (event.key === 'Escape' && activeVideo?.frame.contains(event.target)) {
      event.preventDefault();
      closeVideo(true);
    }
  });
  window.addEventListener('orzel:site-settings-applied', event => {
    Object.assign(settings, event.detail);
    for (const link of content.querySelectorAll('[data-fortress-watch]')) {
      link.href = `https://www.youtube.com/watch?v=${link.dataset.fortressWatch}`;
    }
    refresh();
  });
  window.addEventListener('orzel:feature-changed', event => {
    settings[event.detail.key] = event.detail.value;
    refresh();
  });
  const loginObserver = new MutationObserver(syncLoginVideos);
  loginObserver.observe(layer, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('pageshow', event => {
    if (event.persisted && loginWasOpen) rotateVideos();
  });
  const languageObserver = new MutationObserver(localize);
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
}

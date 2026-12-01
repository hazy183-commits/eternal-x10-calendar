import { PREVIEW_ORIGIN, resolveFeature } from './siteFeatures.js';
import './loginFortress.css';

const FEATURE = 'login-fortress';
const CHANNEL = 'https://www.youtube.com/@orzelbialyfirstofight';
const settings = {};
const VIDEOS = [
  { id: 'e1OtqZkhExA', title: 'Fly High, White Eagle!', duration: '6:48' },
  { id: 'q5ymTOZ7T-E', title: 'The Cruma Boys in action! OrzełBiały', duration: '10:47' },
  { id: 'No6cJO1LPyc', title: 'Baium · Stop Party', duration: '16:00' },
];

const COPY = {
  pl: {
    recruit: 'Dołącz do Orła Białego',
    invitation: 'Grasz na Eternal x10? Zbierz z nami party na PvP, stań na murach podczas siege i ruszaj na epiki. Jeśli lubisz grać dla ekipy, odezwij się do nas.',
    contact: 'Napisz do nas',
    films: 'Orły w akcji',
    channel: 'Wszystkie filmy na YouTube',
    approval: 'Nowe konto wymaga zatwierdzenia przez administrację.',
    watch: 'Oglądaj na YouTube',
  },
  en: {
    recruit: 'Join Orzeł Biały',
    invitation: 'Playing on Eternal x10? Party up with us for PvP, defend the walls in sieges and take on epic bosses. If you play for the team, get in touch.',
    contact: 'Get in touch',
    films: 'Orzeł Biały in action',
    channel: 'All videos on YouTube',
    approval: 'New accounts require approval by a clan administrator.',
    watch: 'Watch on YouTube',
  },
};

function filmCard({ id, title, duration }) {
  return `<article class="fortress-film">
    <button class="fortress-play" type="button" data-fortress-video="${id}" aria-label="${title}">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async">
      <span class="fortress-play-icon" aria-hidden="true">▶</span>
      <span class="fortress-duration">${duration}</span>
    </button>
    <h3>${title}</h3>
    <a class="fortress-watch" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" data-fortress-watch="${id}" data-fortress-copy="watch"></a>
  </article>`;
}

function playClip(button) {
  const clip = VIDEOS.find(video => video.id === button.dataset.fortressVideo);
  if (!clip) return;
  const player = document.createElement('iframe');
  player.className = 'fortress-player';
  player.src = `https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0`;
  player.title = clip.title;
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  button.replaceWith(player);
  player.focus();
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
        <h2 id="fortressRecruitTitle" data-fortress-copy="recruit"></h2>
        <p data-fortress-copy="invitation"></p>
      </div>
      <button type="button" data-ob-recruit-write data-fortress-copy="contact"></button>
    </section>
    <section aria-labelledby="fortressFilmsTitle">
      <div class="fortress-films-heading">
        <h2 id="fortressFilmsTitle" data-fortress-copy="films"></h2>
        <a href="${CHANNEL}/videos" target="_blank" rel="noopener noreferrer" data-fortress-copy="channel"></a>
      </div>
      <div class="fortress-film-grid">${VIDEOS.map(filmCard).join('')}</div>
    </section>
  </section>`;
  const content = mediaTemplate.content.firstElementChild;
  const recruitment = content.querySelector('.fortress-recruit');
  let recruitmentForm;

  function placeRecruitmentForm() {
    const form = authBox.querySelector(':scope > .ob-recruit-form-box');
    if (!form) return;
    recruitmentForm = form;
    recruitment.append(form);
  }

  const recruitmentObserver = new MutationObserver(placeRecruitmentForm);

  function localize() {
    const copy = document.documentElement.lang === 'en' ? COPY.en : COPY.pl;
    for (const element of content.querySelectorAll('[data-fortress-copy]')) {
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
      shell.querySelector('.ob-gate-grid').after(content);
      placeRecruitmentForm();
      recruitmentObserver.observe(authBox, { childList: true });
    } else {
      recruitmentObserver.disconnect();
      if (recruitmentForm) authBox.append(recruitmentForm);
      banner.remove();
      mediaTemplate.content.append(content);
    }
  }

  content.addEventListener('click', event => {
    const button = event.target.closest('[data-fortress-video]');
    if (button) playClip(button);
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
  const languageObserver = new MutationObserver(localize);
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  refresh();
}

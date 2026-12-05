import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { sceneAtlases } from '../lib/christmasEventScenes.js';

const cache = new Map();
async function renderScene(scene) {
  const root = new URL('../public/images/holiday/', import.meta.url);
  if (scene === 'frintezza' || scene === 'zaken') {
    const file = scene === 'frintezza' ? 'frintezza-christmas-full-head-v2.png' : 'christmas-scenes-zaken-storm-2026.png';
    return sharp(await readFile(new URL(file, root))).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 88 }).toBuffer();
  }
  const atlas = sceneAtlases.find(atlas => atlas.keys.includes(scene));
  const bytes = await readFile(new URL('christmas-scenes-' + atlas.file + '-2026.png', root));
  const { width, height } = await sharp(bytes).metadata();
  const index = atlas.keys.indexOf(scene), column = index % atlas.columns, row = Math.floor(index / atlas.columns);
  const left = Math.floor(width * column / atlas.columns) + 2, top = Math.floor(height * row / atlas.rows) + 2;
  return sharp(bytes).extract({ left, top, width: Math.floor(width * (column + 1) / atlas.columns) - 2 - left, height: Math.floor(height * (row + 1) / atlas.rows) - 2 - top }).webp({ quality: 90 }).toBuffer();
}
export default async function handler(req, res) {
  const scene = new URL(req.url, 'https://orzelbialy.eu').searchParams.get('scene');
  if (!sceneAtlases.some(atlas => atlas.keys.includes(scene))) return res.status(404).end();
  try {
    if (!cache.has(scene)) cache.set(scene, renderScene(scene).catch(error => { cache.delete(scene); throw error; }));
    const bytes = await cache.get(scene);
    res.setHeader('Content-Type', 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    return res.status(200).send(bytes);
  } catch {
    return res.status(503).end();
  }
}

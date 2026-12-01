import { SITE_FEATURES } from '../src/siteFeatures.js';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).end();
  }
  return res.status(200).json({ featureIds: SITE_FEATURES.map(feature => feature.id) });
}

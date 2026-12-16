// Builds the marketing website: copies site/ to dist/ and adds the public
// Supabase details the enquiry forms need, from the Cloudflare build settings.
import { cpSync, rmSync, writeFileSync } from 'node:fs';

const url = (process.env.VITE_SUPABASE_URL || '').trim().replace(/\/$/, '');
const key = (process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isSecret = (value) => {
  if (value.startsWith('sb_secret_')) return true;
  try { return JSON.parse(Buffer.from(value.split('.')[1], 'base64url').toString()).role === 'service_role'; } catch { return false; }
};
if (isSecret(key)) {
  console.error('Stopped: VITE_SUPABASE_PUBLISHABLE_KEY holds a secret key. Use the publishable (anon) key.');
  process.exit(1);
}
if (!url || !key) {
  console.error('VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY is missing, so the enquiry forms cannot send.');
  // Never replace the working live site with one whose forms are broken.
  if ((process.env.WORKERS_CI_BRANCH || process.env.CF_PAGES_BRANCH) === 'main') process.exit(1);
}

rmSync('dist', { recursive: true, force: true });
cpSync('site', 'dist', { recursive: true });
writeFileSync('dist/config.js', `window.D360CFG=${JSON.stringify({ u: url, k: key })};\n`);
console.log('Website built to dist/');

// Daily refresh of the GitCat badge with the latest GitHub contribution count.
import { mkdirSync, writeFileSync } from 'node:fs';

const USER = 'sena-1212';
// The signed URL is a fallback snapshot; GitCat serves newer server data when it has it.
const BADGE = 'https://git-cat-six.vercel.app/api/render/farm/sena-1212?theme=TWILIGHT_CLOUD&s=ZdFNS4MxDAfw75JzhCZtk_a5Kuhg4GXiYQzpW44enHoRv7s8m8LqboEfSf5pv-ATFkL4gAWO47XcEBMDwhssLAgNFhJRhFFhgd3zZru5f9i93G4fn-4AoZX3Iyz7_Vq8dPOFJI-ugBRQkJAOeLbqfe6ULCigIiOh-yNtzaXCIg7WjkvqVmrWLhYA2c3mgg7iFpQB40zRYvelWF2D5NmS12JiRAIYZiLroTUNxoB-ppGzazmGKIDk5vzB96pidXQ4weVE6VqpNXWAee4SJR_MShiA_y7LvUZpIjH_xncXVycmGWylX5uwc1KDd7Rum8haqkWlpHHKPxnHqD16Kun8kNM2T63mXOSKkkVnkTyN6yA9a4yFifP5R1c6fP8A.XhqC5EBxV9K3qT27ZDpOYbintyuuEU6M_is5gVHMzas';

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'gitcat-badge-updater' } });
  if (!res.ok) throw new Error(url + ' -> ' + res.status);
  return res.text();
}

const page = await get('https://github.com/users/' + USER + '/contributions');
const count = page.match(/([\d,]+)\s+contributions?\s+in the last year/);
if (!count) throw new Error('contribution count not found');

const svg = await get(BADGE);
const label = /GitHub Commits: [\d,]+/;
if (!svg.includes('<svg') || !label.test(svg)) throw new Error('unexpected badge content');

mkdirSync('assets', { recursive: true });
writeFileSync('assets/gitcat.svg', svg.replace(label, 'GitHub Commits: ' + count[1]));
console.log('updated: ' + count[1]);

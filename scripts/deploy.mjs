/**
 * Cloudflare Workers Deploy Helper
 *
 * Public repoda KV Namespace ID'sini gizli tutmak için:
 * Cloudflare Workers -> Settings -> Build -> Variables and Secrets (Secret) alanına
 * `PROFILE_KV_ID` tanımlandığında, deploy anında geçici yapılandırmaya `PROFILE_KV`
 * binding'ini otomatik ekler ve `npx wrangler deploy` çalıştırır.
 */

import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const baseConfigPath = 'wrangler.jsonc';
const tempConfigPath = '.wrangler.deploy.json';
const kvId = (process.env.PROFILE_KV_ID || process.env.PROFILE_KV || '').trim();
const extraArgs = process.argv.slice(2);

let configPathToUse = baseConfigPath;
let createdTemp = false;

try {
  if (kvId) {
    const raw = readFileSync(baseConfigPath, 'utf8');
    const config = JSON.parse(raw);
    config.kv_namespaces = [
      ...(Array.isArray(config.kv_namespaces) ? config.kv_namespaces : []),
      { binding: 'PROFILE_KV', id: kvId }
    ];
    writeFileSync(tempConfigPath, JSON.stringify(config, null, 2), 'utf8');
    configPathToUse = tempConfigPath;
    createdTemp = true;
    console.log('PROFILE_KV binding injected from secret PROFILE_KV_ID.');
  } else {
    console.log('PROFILE_KV_ID not set; deploying with base wrangler.jsonc.');
  }

  const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const res = spawnSync(npxBin, ['wrangler', 'deploy', '-c', configPathToUse, ...extraArgs], {
    stdio: 'inherit'
  });

  process.exitCode = res.status ?? 1;
} finally {
  if (createdTemp) {
    try { unlinkSync(tempConfigPath); } catch {}
  }
}

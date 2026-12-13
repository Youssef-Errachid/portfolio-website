/**
 * Wrapper to run GitHub, HackerRank, and Stack Overflow fetch scripts independently.
 * All scripts run regardless of each other's success/failure.
 * Exits with non-zero only if ALL fail (or if GitHub fails in CI with REQUIRE_GITHUB_TOKEN=1).
 */
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const scripts = [
  { name: 'GitHub', path: resolve('scripts/github/fetch.mjs') },
  { name: 'HackerRank', path: resolve('scripts/hackerrank/fetch.mjs') },
  { name: 'Stack Overflow', path: resolve('scripts/stackoverflow/fetch.mjs') },
  { name: 'Docker Hub', path: resolve('scripts/dockerhub/fetch.mjs') },
];

const args = process.argv.slice(2);
const force = args.includes('--force');
const isCI = process.env.CI || process.env.NETLIFY || process.env.VERCEL;

let anySuccess = false;
let githubFailed = false;

for (const script of scripts) {
  const scriptArgs = force ? ['--force'] : [];
  const result = spawnSync('node', [script.path, ...scriptArgs], {
    stdio: 'inherit',
    env: { ...process.env, FORCE: force ? '1' : '' },
  });

  if (result.status === 0) {
    console.log(`[fetch-all] ${script.name}: OK`);
    anySuccess = true;
  } else {
    console.error(`[fetch-all] ${script.name}: FAILED (exit code ${result.status})`);
    if (script.name === 'GitHub') githubFailed = true;
  }
}

// In CI with REQUIRE_GITHUB_TOKEN=1, fail if GitHub failed
const requireToken = process.env.REQUIRE_GITHUB_TOKEN === '1';
if (isCI && requireToken && githubFailed) {
  console.error('[fetch-all] GitHub fetch failed in CI with REQUIRE_GITHUB_TOKEN=1');
  process.exit(1);
}

// Otherwise, succeed if at least one script succeeded
if (!anySuccess) {
  console.error('[fetch-all] All fetch scripts failed');
  process.exit(1);
}

console.log('[fetch-all] Done');
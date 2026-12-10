import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = mkdtempSync(join(tmpdir(), 'pulso-vitest-'));
try {
  const env = { ...process.env };
  if (process.allowedNodeEnvironmentFlags.has('--experimental-webstorage') && process.allowedNodeEnvironmentFlags.has('--localstorage-file')) {
    env.NODE_OPTIONS = `--experimental-webstorage --localstorage-file="${join(dir, 'storage')}"`;
  }
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('../node_modules/vitest/vitest.mjs', import.meta.url)), 'run', '--environment', 'jsdom'], { env, stdio: 'inherit' });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally { rmSync(dir, { recursive: true, force: true }); }

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const rootDir = process.cwd();
const distDir = resolve(rootDir, 'dist');
const gitDir = resolve(rootDir, '.git');

if (!existsSync(distDir)) {
  console.error('Pasta dist/ não encontrada. Rode "npm run build" primeiro.');
  process.exit(1);
}

const tempDir = mkdtempSync(join(tmpdir(), 'gh-pages-index-'));
const tempIndex = join(tempDir, 'index');

const runGit = (args, extraEnv = {}) =>
  execFileSync('git', args, {
    cwd: rootDir,
    env: { ...process.env, ...extraEnv },
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

try {
  runGit(['--git-dir', gitDir, '--work-tree', distDir, 'add', '--all', '--force'], {
    GIT_INDEX_FILE: tempIndex,
  });

  const treeHash = runGit(['--git-dir', gitDir, 'write-tree'], {
    GIT_INDEX_FILE: tempIndex,
  });

  const sha = runGit(['rev-parse', '--short', 'HEAD']);
  const commitHash = runGit([
    '--git-dir',
    gitDir,
    'commit-tree',
    treeHash,
    '-m',
    `Deploy dist (${sha}) to gh-pages`,
  ]);

  execFileSync('git', ['push', '--force', 'origin', `${commitHash}:refs/heads/gh-pages`], {
    cwd: rootDir,
    stdio: 'inherit',
  });

  console.log(`\nDeploy publicado na branch origin/gh-pages (${commitHash.slice(0, 7)}).`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}

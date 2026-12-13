// Run from the working branch after reviewing each commit for public release.
// Git replay builds new objects without checking out files or changing the index.
'use strict';
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const branch = 'codex/game-lead-sync';
const ref = 'refs/heads/' + branch;
const repo = 'https://github.com/RenchezLove/game-dev-team';
const base = 'b6187322f3cb22029fb9b0aabf706a46d3cf12bf';
const git = (...args) => execFileSync('git', args, {
  cwd: path.resolve(__dirname, '..'), encoding: 'utf8', windowsHide: true,
  maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'inherit']
}).trimEnd();
function check(ok, message) {
  if (!ok) throw new Error(message);
}
function remoteHead() {
  const result = git('ls-remote', '--heads', 'origin', ref);
  if (!result) return '';
  const [sha, name] = result.split('\t');
  check(name === ref && /^[a-f0-9]{40}$/.test(sha), 'Unexpected remote reference');
  return sha;
}
function delta(sha) {
  return git('diff', '--raw', '--no-abbrev', '--no-renames', sha + '^', sha);
}
function main(args) {
  const dry = args[0] === '--dry-run';
  if (dry) args.shift();
  check(args.length && args.every(x => /^[0-9a-f]{7,40}$/i.test(x)),
    'Usage: node scripts/push-game-lead.cjs [--dry-run] <oldest SHA> ... <newest SHA>');
  for (const flags of [[], ['--push']]) {
    check(git('remote', 'get-url', ...flags, '--all', 'origin') === repo + '.git',
      'Check origin URL before publishing');
  }
  const ids = args.map(x => git('rev-parse', '--verify', x + '^{commit}'));
  const last = ids.at(-1);
  git('merge-base', '--is-ancestor', last, 'HEAD');
  const range = ids[0] + '^..' + last;
  check(git('rev-list', '--reverse', range) === ids.join('\n') &&
    !git('rev-list', '--merges', range), 'Pass consecutive non-merge commits in order');
  check(!git('worktree', 'list', '--porcelain').split(/\r?\n/).includes('branch ' + ref),
    'Sync branch must not be checked out');
  const old = git('rev-parse', '--verify', ref);
  check((remoteHead() || base) === old, 'Review local and remote sync branch differences');
  const update = git('replay', '--advance', branch, range).split(/\s+/);
  const next = update[2];
  check(update.length === 4 && update[0] === 'update' && update[1] === ref &&
    /^[a-f0-9]{40}$/.test(next) && update[3] === old, 'Unexpected replay result');
  const copies = git('rev-list', '--reverse', old + '..' + next).split(/\r?\n/);
  check(copies.length === ids.length, 'Unexpected commit count');
  ids.forEach((id, i) => {
    const changes = delta(id);
    check(changes && changes === delta(copies[i]), 'Review differing file versions at ' + id);
  });
  console.log(git('diff', '--stat', old, next));
  if (dry) return console.log('Dry run. Verified commits:', ids.length);
  git('push', '--no-follow-tags', 'origin', next + ':' + ref);
  git('update-ref', ref, next, old);
  check(remoteHead() === next && git('rev-parse', ref) === next, 'Verify sync branch manually');
  console.log('Verified:', repo + '/commit/' + next);
}
try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const projectRoot = new URL('../', import.meta.url);
const publicRegistry = 'https://registry.npmjs.org/';
const lock = JSON.parse(readFileSync(new URL('package-lock.json', projectRoot), 'utf8'));

// Package sources must stay portable even when contributors have a private
// registry configured globally. This check is also suitable for future CI.
for (const location of ['.npmrc', '../.npmrc']) {
  const config = readFileSync(new URL(location, projectRoot), 'utf8');
  const registries = config
    .split(/\r?\n/)
    .filter((line) => /^\s*(?:@[^:]+:)?registry\s*=/.test(line));
  assert.ok(registries.length > 0, `${location} must explicitly configure public npm.`);
  for (const setting of registries) {
    const registry = setting.slice(setting.indexOf('=') + 1).trim();
    assert.equal(registry, publicRegistry, `${location} contains a non-public registry setting.`);
  }
}

const packages = Object.entries(lock.packages ?? {}).filter(([name]) => name !== '');
assert.ok(packages.length > 0, 'The lockfile must contain resolved dependencies.');

let verified = 0;
for (const [name, dependency] of packages) {
  if (dependency.link) continue;
  assert.ok(dependency.resolved, `${name} is missing a resolved package source.`);
  const source = new URL(dependency.resolved);
  assert.equal(
    source.origin,
    new URL(publicRegistry).origin,
    `${name} must resolve from public npm.`,
  );
  assert.equal(source.username + source.password, '', `${name} must not contain credentials.`);
  assert.ok(dependency.integrity, `${name} is missing an integrity hash.`);
  verified++;
}

console.log(`Verified ${verified} dependency sources: public npm only, with integrity hashes.`);

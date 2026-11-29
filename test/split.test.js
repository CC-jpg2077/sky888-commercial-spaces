'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

test('the repository exposes separate frontend and backend workspaces', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.deepEqual(pkg.workspaces, ['backend']);

  for (const file of [
    'frontend/index.html',
    'frontend/js/site.js',
    'frontend/data/units.json',
    'backend/server.js',
    'backend/src/app.js',
    'backend/src/db.js',
    'backend/package.json'
  ]) {
    assert.equal(fs.existsSync(path.join(root, file)), true, file);
  }
});

test('configured API URLs stay root-relative and resolve to the API origin', () => {
  const context = {
    window: { SKY888_CONFIG: { apiBaseUrl: 'https://api.example.test' } },
    URL
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(root, 'frontend/js/api-url.js'), 'utf8'),
    context
  );

  assert.equal(context.window.SkyApi.url('/api/site'), 'https://api.example.test/api/site');
  assert.equal(context.window.SkyApi.url('/api/requests'), 'https://api.example.test/api/requests');
  assert.equal(context.window.SkyApi.url('/api/admin/spaces'), 'https://api.example.test/api/admin/spaces');
  assert.equal(context.window.SkyApi.url('/api/photos/42'), 'https://api.example.test/api/photos/42');
  assert.throws(() => context.window.SkyApi.url('api/site'), /root-relative/);
});


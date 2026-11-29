'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { backupDb, assertSafeDbPath } = require('../scripts/backup-db');

test('database backup preserves tables and photo bytes without overwriting', async () => {
  const Database = require('better-sqlite3');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sky888-db-'));
  const source = path.join(dir, 'source.db');
  const destination = path.join(dir, 'backup.db');
  const db = new Database(source);
  db.exec('CREATE TABLE items (id INTEGER PRIMARY KEY, bytes BLOB);');
  db.prepare('INSERT INTO items (bytes) VALUES (?)').run(Buffer.from([1, 2, 3, 4]));
  db.close();

  assert.equal(await backupDb(source, destination), destination);
  const copy = new Database(destination, { readonly: true });
  assert.equal(copy.prepare('SELECT COUNT(*) AS n FROM items').get().n, 1);
  assert.deepEqual(Array.from(copy.prepare('SELECT bytes FROM items').get().bytes), [1, 2, 3, 4]);
  copy.close();

  await assert.rejects(() => backupDb(source, source), /same file/i);
  await assert.rejects(() => backupDb(source, destination), /already exists/i);
});

test('production database paths must be absolute', () => {
  assert.throws(() => assertSafeDbPath(undefined, 'production'), /DB_PATH.*required/i);
  assert.throws(() => assertSafeDbPath('data/sky888.db', 'production'), /absolute/i);
  assert.equal(assertSafeDbPath('/var/lib/sky888/sky888.db', 'production'), '/var/lib/sky888/sky888.db');
});

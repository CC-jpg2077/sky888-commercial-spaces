'use strict';

const fs = require('node:fs');
const path = require('node:path');

function assertSafeDbPath(file, environment = process.env.NODE_ENV) {
  if (!file) throw new Error('DB_PATH is required in production.');
  if (environment === 'production' && !path.isAbsolute(file)) {
    throw new Error('DB_PATH must be an absolute path in production.');
  }
  return file;
}

async function backupDb(sourcePath, destinationPath) {
  const source = path.resolve(sourcePath);
  const destination = path.resolve(destinationPath);
  if (source === destination) throw new Error('Source and destination refer to the same file.');
  if (fs.existsSync(destination)) throw new Error('Destination already exists.');
  if (!fs.existsSync(source)) throw new Error('Source database does not exist.');

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  const Database = require('better-sqlite3');
  const sourceDb = new Database(source, { readonly: true });
  try {
    await sourceDb.backup(destination);
    return destination;
  } finally {
    sourceDb.close();
  }
}

if (require.main === module) {
  const [, , source, destination] = process.argv;
  if (!source || !destination) {
    console.error('Usage: node scripts/backup-db.js <source-path> <destination-path>');
    process.exit(1);
  }
  try {
    const resultPromise = backupDb(source, destination);
    Promise.resolve(resultPromise).then((result) => {
      console.log(`SQLite backup created at ${result}`);
    }).catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = { backupDb, assertSafeDbPath };

import { db, initDb } from './db';

try {
  initDb();
  const users = db.prepare('SELECT * FROM users').all();
  console.log('Users:', users);
  const manifests = db.prepare('SELECT * FROM manifests').all();
  console.log('Manifests:', manifests);
} catch (error) {
  console.error('Error:', error);
}

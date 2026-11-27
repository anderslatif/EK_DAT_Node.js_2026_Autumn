import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('dnd.db');

export default db;
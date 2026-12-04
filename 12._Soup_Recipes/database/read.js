import db from './connection.js';

const result = await db.soups.find().toArray();

console.log(result);
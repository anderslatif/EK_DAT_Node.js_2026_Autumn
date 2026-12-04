import db from './connection.js';

const result = await db.soups.deleteMany({ name: "Lobster" });

console.log(result);
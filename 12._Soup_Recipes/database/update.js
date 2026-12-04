import db from './connection.js';

const result = await db.soups.updateOne({ name: "Lobster"}, { $set: { price: 100_000_000 }});

console.log(result);

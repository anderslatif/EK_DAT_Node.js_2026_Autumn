import db from "./connection.js";

const result = await db.soups.insertOne({ name: "Lobster" });

console.log(result);

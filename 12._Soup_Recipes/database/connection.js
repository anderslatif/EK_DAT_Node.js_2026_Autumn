import { MongoClient } from 'mongodb';

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

const dbName = "soup_recipes";

await client.connect();

const db = client.db(dbName);

export default {
    brands: db.collection('brands'),    
    soups: db.collection('soups')
}
// backend/db.ts
import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGO_URI!;
const client = new MongoClient(uri);

export async function connectToDatabase() {
  try {
    await client.connect();
    return client.db('nirogGyan'); // database name
  } catch (err) {
    console.error('MongoDB connection failed', err);
    throw err;
  }
}

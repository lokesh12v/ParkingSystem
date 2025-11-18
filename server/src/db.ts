import { MongoClient, Db } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
export let db: Db;

export async function connectDB(): Promise<Db> {
  try {
    await client.connect();
    db = client.db("ParkingSystem"); // connect to your database
    console.log("MongoDB Connected Successfully!");
    return db;
  } catch (error) {
    console.error("MongoDB Connection Failed:", error);
    throw error;
  }
}

export function getDB() {
  if (!db) {
    throw new Error("Database not connected!");
  }
  return db;
}


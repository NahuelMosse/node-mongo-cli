import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error("Falta la URL de MongoDB en el archivo .env");
}

const client = new MongoClient(mongoUrl);

let isConnected = false;

export async function getMongoClient(): Promise<MongoClient> {
  if (!isConnected) {
    await client.connect();
  }
  return client;
}
import { Db, MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error('Falta la URL de MongoDB en el archivo .env');
}

const client = new MongoClient(mongoUrl);
let db: Db;

let isConnected = false;

export async function getMongoDb(): Promise<Db> {
  if (!isConnected) {
    await client.connect();
    db = client.db(process.env.DB_NAME || 'tp2');
  }
  return db;
}

export async function createDb(): Promise<void> {
  await getMongoDb();
  console.log(`Base de datos ${db.databaseName} creada o conectada exitosamente.`);
}

export async function dropDb(): Promise<void> {
  if (db) {
    await db.dropDatabase();
  } else {
    throw new Error('No se pudo obtener la conexión a la base de datos');
  }
  console.log(`Base de datos ${db.databaseName} eliminada exitosamente.`);
}

export async function createCollections(): Promise<void> {
  const collections = ['client', 'district', 'purchase', 'product'];

  for (const collection of collections) {
    await db.createCollection(collection);
  }
  console.log(`Colecciones ${collections.join(', ')} creadas exitosamente.`);
}
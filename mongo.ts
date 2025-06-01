import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error("Falta la URL de MongoDB en el archivo .env");
}

const client = new MongoClient(mongoUrl);

const nombreDB = process.env.DB_NAME || "tp2";

(async () => {
    client.connect();
    const db = client.db(nombreDB);
    console.log(`Base de datos '${nombreDB}' creada (se activa al insertar datos).`);

    const nombre = "test";
    db.createCollection(nombre);
    console.log(`Colección '${nombre}' creada en '${nombreDB}'.`);
})();
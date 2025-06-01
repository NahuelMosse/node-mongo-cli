import inquirer from "inquirer";
import { createCollections, createDb, dropDb } from "./db/mongo";

enum menuValues {
    CREATE_DB = "createDB",
    DELETE_DB = "deleteDB",
    CREATE_COLLECTIONS = "createCollections",
    EXIT = "exit",
}

async function main() {
    while (true) {
        const { option } = await inquirer.prompt([
            {
                type: "list",
                name: "option",
                message: "Seleccioná una opción:",
                choices: [
                    { name: "Crear base de datos", value: menuValues.CREATE_DB },
                    { name: "Eliminar base de datos", value: menuValues.DELETE_DB },
                    { name: "Crear colecciones", value: menuValues.CREATE_COLLECTIONS },
                    { name: "Salir", value: menuValues.EXIT }
                ]
            }
        ]);
        
        switch (option) {
            case menuValues.CREATE_DB: {
                await createDb();
                break;
            }
            case menuValues.DELETE_DB: {
                await dropDb();
                break;
            }
            case menuValues.CREATE_COLLECTIONS: {
                await createCollections();
                break;
            }
            case menuValues.EXIT: {
                console.log("Saliendo...");
                process.exit(0);
            }
        }
    }
}

main();
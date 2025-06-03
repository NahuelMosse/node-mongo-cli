import inquirer from "inquirer";
import { createCollections, createDb, dropDb } from "./db/mongo";
import { serviceRepo } from "./app/servicesResolver";

enum menuValues {
    CREATE_DB = "createDB",
    DELETE_DB = "deleteDB",
    CREATE_COLLECTIONS = "createCollections",
    EXIT = "exit",
    CLIENTS = 'clients',
    DISTRICT = 'district',
    PRODUCTS = 'products',
    PURCHASES = 'purchases',
    LIST = 'list',
    CREATE = 'create',
    MODIFY = 'modify',
    DELETE = 'delete'
}

async function main() {
    const {
        clientService,
        districtService,
        productService,
        purchaseService
    } = await serviceRepo();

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
                    { name: "Clientes", value: menuValues.CLIENTS },
                    { name: "Localidad", value: menuValues.DISTRICT },
                    { name: "Productos", value: menuValues.PRODUCTS },
                    { name: "Compras", value: menuValues.PURCHASES },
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
            case menuValues.CLIENTS: {
                const { action } = await inquirer.prompt([
                    {
                        type: "list",
                        name: "action",
                        message: "Seleccioná una acción para Clientes:",
                        choices: [
                            { name: "Listar", value: menuValues.LIST },
                            { name: "Crear", value: menuValues.CREATE },
                            { name: "Modificar", value: menuValues.MODIFY },
                            { name: "Eliminar", value: menuValues.DELETE },
                            { name: "Salir", value: menuValues.EXIT }
                        ]
                    }
                ]);
                switch (action) {
                    case menuValues.LIST: {
                        const clients = await clientService.list();
                        console.log(clients);
                        break;
                    }
                    case menuValues.CREATE: {
                        const newClient = await clientService.create();
                        console.log("Cliente creado:", newClient);
                        break;
                    }
                    case menuValues.MODIFY: {
                        const modifiedClient = await clientService.modify();
                        console.log("Cliente modificado:", modifiedClient);
                        break;
                    }
                    case menuValues.DELETE: {
                        const id = await clientService.delete();
                        console.log("Cliente eliminado:", id);
                        break;
                    }
                    case menuValues.EXIT: {
                        console.log("Saliendo...");
                    }
                }
                break;
            }
            case menuValues.DISTRICT: {
                const { action } = await inquirer.prompt([
                    {
                        type: "list",
                        name: "action",
                        message: "Seleccioná una acción para Localidad:",
                        choices: [
                            { name: "Listar", value: menuValues.LIST },
                            { name: "Crear", value: menuValues.CREATE },
                            { name: "Modificar", value: menuValues.MODIFY },
                            { name: "Eliminar", value: menuValues.DELETE },
                            { name: "Salir", value: menuValues.EXIT }
                        ]
                    }
                ]);
                switch (action) {
                    case menuValues.LIST: {
                        const clients = await districtService.list();
                        console.log(clients);
                        break;
                    }
                    case menuValues.CREATE: {
                        const newClient = await districtService.create();
                        console.log("Cliente creado:", newClient);
                        break;
                    }
                    case menuValues.MODIFY: {
                        const modifiedClient = await districtService.modify();
                        console.log("Cliente modificado:", modifiedClient);
                        break;
                    }
                    case menuValues.DELETE: {
                        const id = await districtService.delete();
                        console.log("Cliente eliminado:", id);
                        break;
                    }
                    case menuValues.EXIT: {
                        console.log("Saliendo...");
                    }
                }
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
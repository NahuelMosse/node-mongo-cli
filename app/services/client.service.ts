import inquirer from "inquirer";
import { Client } from "../domain/client.domain";
import { ClientRepository } from "../repositories/client.repository";
import { DistrictService } from "./district.service";

export class ClientService {
  constructor(
    private clientRepo: ClientRepository,
    private districtService: DistrictService
  ) {}

  async create(): Promise<Client | void> {
    const districts = await this.districtService.list();

    if (districts.length === 0) {
      console.log("No hay localidades registradas. Creá una antes de agregar clientes.");
      return;
    }

    const clientData = await inquirer.prompt([
      {
        type: "input",
        name: "firstName",
        message: "Nombre:",
        validate: (input) => input ? true : "El nombre no puede estar vacío."
      },
      {
        type: "input",
        name: "lastName",
        message: "Apellido:",
        validate: (input) => input ? true : "El apellido no puede estar vacío."
      },
      {
        type: "input",
        name: "email",
        message: "Email:",
        validate: (input) => /\S+@\S+\.\S+/.test(input) || "Email inválido"
      },
      {
        type: "input",
        name: "street",
        message: "Calle:",
        validate: (input) => input ? true : "La calle no puede estar vacía."
      },
      {
        type: "input",
        name: "number",
        message: "Número:",
        validate: (input) => input ? true : "El número no puede estar vacío."
      },
      {
        type: "list",
        name: "districtId",
        message: "Seleccioná la localidad:",
        choices: districts.map(d => ({
          name: `${d.name} (${d.state})`,
          value: d._id!.toString()
        }))
      }
    ]);

    const newClient: Client = {
      firstName: clientData.firstName,
      lastName: clientData.lastName,
      email: clientData.email,
      address: {
        street: clientData.street,
        number: clientData.number,
        districtId: clientData.districtId
      }
    };

    await this.clientRepo.create(newClient);
    console.log("Cliente creado con éxito.");
    return newClient;
  }

  async modify(): Promise<Client | void> {
    const clients = await this.list();

    if (clients.length === 0) {
      console.log("No hay clientes para modificar.");
      return;
    }

    const clientChoices = clients.map(client => ({
      name: `${client.firstName} ${client.lastName}`,
      value: client._id!.toString()
    }));

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná el cliente a modificar:",
        choices: clientChoices
      }
    ]);

    const client = clients.find(c => c._id!.toString() === selectedId);
    if (!client) {
      console.log("Cliente no encontrado.");
      return;
    }

    const districts = await this.districtService.list();

    const updatedData = await inquirer.prompt([
      {
        type: "input",
        name: "firstName",
        message: `Nombre (${client.firstName}):`,
        default: client.firstName
      },
      {
        type: "input",
        name: "lastName",
        message: `Apellido (${client.lastName}):`,
        default: client.lastName
      },
      {
        type: "input",
        name: "email",
        message: `Email (${client.email}):`,
        default: client.email
      },
      {
        type: "input",
        name: "street",
        message: `Calle (${client.address.street}):`,
        default: client.address.street
      },
      {
        type: "input",
        name: "number",
        message: `Número (${client.address.number}):`,
        default: client.address.number
      },
      {
        type: "list",
        name: "districtId",
        message: `Localidad actual: ${client.address.districtId}. Seleccioná una nueva:`,
        choices: districts.map(d => ({
          name: `${d.name} (${d.state})`,
          value: d._id!.toString()
        })),
        default: client.address.districtId
      }
    ]);

    const partialClient: Partial<Client> = {
      firstName: updatedData.firstName,
      lastName: updatedData.lastName,
      email: updatedData.email,
      address: {
        street: updatedData.street,
        number: updatedData.number,
        districtId: updatedData.districtId
      }
    };

    await this.clientRepo.modify(selectedId, partialClient);
    console.log("Cliente modificado exitosamente.");
    return { ...client, ...partialClient };
  }

  async list(): Promise<Client[]> {
    return this.clientRepo.list();
  }

  async delete(): Promise<string | void> {
    const clients = await this.list();

    if (clients.length === 0) {
      console.log("No hay clientes para eliminar.");
      return;
    }

    const choices = clients.map((client) => ({
      name: `${client.firstName} ${client.lastName}`,
      value: client._id?.toString() || ""
    }));

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná el cliente a eliminar:",
        choices
      }
    ]);

    if (!selectedId) {
      console.log("ID inválido.");
      return;
    }

    await this.clientRepo.delete(selectedId);
    console.log("Cliente eliminado exitosamente.");
    return selectedId;
  }
}
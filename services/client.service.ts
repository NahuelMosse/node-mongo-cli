import { Client } from "../domain/client.domain";
import { ClientRepository } from "../repositories/client.repository";

export class ClientService {
  constructor(private clientRepo: ClientRepository) {}

  async create(client: Client) {
    // Validaciones adicionales podrían ir acá
    return this.clientRepo.create(client);
  }

  async list(): Promise<Client[]> {
    return this.clientRepo.list();
  }

  async delete(id: string) {
    return this.clientRepo.delete(id);
  }
}
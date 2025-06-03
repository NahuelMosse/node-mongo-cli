import { Collection, Db, ObjectId } from "mongodb";
import { Client } from "../domain/client.domain";

export class ClientRepository {
  private collection: Collection<Client>;

  constructor(db: Db) {
    this.collection = db.collection<Client>("client");
  }

  async create(client: Client): Promise<void> {
    await this.collection.insertOne(client);
  }

  async modify(id: string, client: Partial<Client>): Promise<void> {
    await this.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: client }
    );
  }

  async list(): Promise<Client[]> {
    return this.collection.find().toArray() as Promise<Client[]>;
  }

  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: new ObjectId(id) });
  }
}
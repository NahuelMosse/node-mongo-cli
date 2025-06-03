import { Collection, Db, ObjectId } from "mongodb";
import { Purchase } from "../domain/purchase.domain";

export class PurchaseRepository {
  private collection: Collection<Purchase>;

  constructor(db: Db) {
    this.collection = db.collection<Purchase>("purchase");
  }

  async create(district: Purchase): Promise<void> {
    await this.collection.insertOne(district);
  }

  async modify(id: string, purchase: Partial<Purchase>): Promise<void> {
    await this.collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: purchase }
    );
  }

  async list(): Promise<Purchase[]> {
    return this.collection.find().toArray() as Promise<Purchase[]>;
  }

  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: new ObjectId(id) });
  }
}
import { Collection, Db, ObjectId } from "mongodb";
import { Product } from "../domain/product.domain";

export class ProductRepository {
  private collection: Collection<Product>;

  constructor(db: Db) {
    this.collection = db.collection<Product>("product");
  }

  async create(district: Product): Promise<void> {
    await this.collection.insertOne(district);
  }

  async modify(id: string, product: Partial<Product>): Promise<void> {
    await this.collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: product }
    );
  }

  async list(): Promise<Product[]> {
    return this.collection.find().toArray() as Promise<Product[]>;
  }

  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: new ObjectId(id) });
  }
}
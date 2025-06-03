import { Collection, Db, ObjectId } from "mongodb";
import { District } from "../domain/district.domain";

export class DistrictRepository {
  private collection: Collection<District>;

  constructor(db: Db) {
    this.collection = db.collection<District>("district");
  }

  async create(district: District): Promise<void> {
    await this.collection.insertOne(district);
  }

  async modify(id: string, district: Partial<District>): Promise<void> {
    await this.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: district }
    );
  }

  async list(): Promise<District[]> {
    return this.collection.find().toArray() as Promise<District[]>;
  }

  async delete(id: string): Promise<void> {
    await this.collection.deleteOne({ _id: new ObjectId(id) });
  }
}
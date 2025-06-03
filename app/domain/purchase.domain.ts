import { ObjectId } from "mongodb";

export interface Purchase {
    _id?: ObjectId;
    clientId: string;
    productIds: ObjectId[];
}
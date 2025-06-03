import { ObjectId } from "mongodb";

export interface District {
    _id?: ObjectId;
    name: string;
    state: string;
}
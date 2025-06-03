import { ObjectId } from "mongodb";

export interface Client {
    _id?: ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    address: {
        street: string;
        number: string;
        districtId: string;
    }
}
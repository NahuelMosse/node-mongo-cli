import { getMongoDb } from "../db/mongo";
import { ClientRepository } from "./repositories/client.repository";
import { DistrictRepository } from "./repositories/district.repository";
import { ProductRepository } from "./repositories/product.repository";
import { PurchaseRepository } from "./repositories/purchase.repository";
import { ClientService } from "./services/client.service";
import { DistrictService } from "./services/district.service";
import { ProductService } from "./services/product.service";
import { PurchaseService } from "./services/purchase.service";

export const serviceRepo = async () => {
    const db = await getMongoDb();

    return {
        clientService: new ClientService(
            new ClientRepository(db),
            new DistrictService(new DistrictRepository(db))
        ),
        districtService: new DistrictService(new DistrictRepository(db)),
        productService: new ProductService(new ProductRepository(db)),
        purchaseService: new PurchaseService(new PurchaseRepository(db))
    }
};
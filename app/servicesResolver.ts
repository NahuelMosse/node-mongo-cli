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

    const districtService = new DistrictService(new DistrictRepository(db));
    const clientService = new ClientService(
        new ClientRepository(db),
        districtService
    )
    const productService = new ProductService(new ProductRepository(db));
    const purchaseService = new PurchaseService(
        new PurchaseRepository(db),
        clientService,
        productService
    );

    return {
        clientService,
        districtService,
        productService,
        purchaseService
    }
};
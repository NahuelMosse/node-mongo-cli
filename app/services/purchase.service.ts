import { Purchase } from "../domain/purchase.domain";
import { PurchaseRepository } from "../repositories/purchase.repository";

export class PurchaseService {
  constructor(private purchaseRepo: PurchaseRepository) {}

  async create(purchase: Purchase) {
    // Validaciones adicionales podrían ir acá
    return this.purchaseRepo.create(purchase);
  }

  async list(): Promise<Purchase[]> {
    return this.purchaseRepo.list();
  }

  async delete(id: string) {
    return this.purchaseRepo.delete(id);
  }
}
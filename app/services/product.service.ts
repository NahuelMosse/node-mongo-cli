import { Product } from "../domain/product.domain";
import { ProductRepository } from "../repositories/product.repository";

export class ProductService {
  constructor(private productRepo: ProductRepository) {}

  async create(product: Product) {
    // Validaciones adicionales podrían ir acá
    return this.productRepo.create(product);
  }

  async list(): Promise<Product[]> {
    return this.productRepo.list();
  }

  async delete(id: string) {
    return this.productRepo.delete(id);
  }
}
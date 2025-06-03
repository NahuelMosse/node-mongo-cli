import inquirer from "inquirer";
import { Product } from "../domain/product.domain";
import { ProductRepository } from "../repositories/product.repository";

export class ProductService {
  constructor(private productRepo: ProductRepository) {}

  async create(): Promise<Product> {
    const productData = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: "Nombre del producto:",
        validate: (input) => input ? true : "El nombre no puede estar vacío."
      },
      {
        type: "number",
        name: "price",
        message: "Precio:",
        validate: (input) => {
            const value = Number(input);
            return !isNaN(value) && value > 0 || "El precio debe ser un número mayor a 0.";
        },
        filter: (input) => Number(input)
      },
      {
        type: "number",
        name: "stock",
        message: "Stock:",
        validate: (input) => {
            const value = Number(input);
            return !isNaN(value) && value >= 0 || "El stock debe ser 0 o más.";
        },
        filter: (input) => Number(input)
      }
    ]);

    const newProduct: Product = {
      name: productData.name,
      price: productData.price,
      stock: productData.stock
    };

    await this.productRepo.create(newProduct);
    console.log("Producto creado con éxito.");
    return newProduct;
  }

  async modify(): Promise<Product | void> {
    const products = await this.list();

    if (products.length === 0) {
      console.log("No hay productos para modificar.");
      return;
    }

    const choices = products.map((p) => ({
      name: `${p.name}`,
      value: p._id!.toString()
    }));

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná el producto a modificar:",
        choices
      }
    ]);

    const product = products.find(p => p._id!.toString() === selectedId);
    if (!product) {
      console.log("Producto no encontrado.");
      return;
    }

    const updatedData = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: `Nombre (${product.name}):`,
        default: product.name
      },
      {
        type: "number",
        name: "price",
        message: `Precio (${product.price}):`,
        default: product.price,
        validate: (input) => {
            const value = Number(input);
            return !isNaN(value) && value > 0 || "El precio debe ser un número mayor a 0.";
        },
        filter: (input) => Number(input)
      },
      {
        type: "number",
        name: "stock",
        message: `Stock (${product.stock}):`,
        default: product.stock,
        validate: (input) => {
            const value = Number(input);
            return !isNaN(value) && value >= 0 || "El stock debe ser 0 o más.";
        },
        filter: (input) => Number(input)
      }
    ]);

    const updatedProduct: Partial<Product> = {
      name: updatedData.name,
      price: updatedData.price,
      stock: updatedData.stock
    };

    await this.productRepo.modify(selectedId, updatedProduct);
    console.log("Producto modificado con éxito.");
    return { ...product, ...updatedProduct };
  }

  async list(): Promise<Product[]> {
    return this.productRepo.list();
  }

  async delete(): Promise<string | void> {
    const products = await this.list();

    if (products.length === 0) {
      console.log("No hay productos para eliminar.");
      return;
    }

    const choices = products.map((p) => ({
      name: `${p.name}`,
      value: p._id!.toString()
    }));

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná el producto a eliminar:",
        choices
      }
    ]);

    await this.productRepo.delete(selectedId);
    console.log("Producto eliminado con éxito.");
    return selectedId;
  }
}
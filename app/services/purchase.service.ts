import { ObjectId } from "mongodb";
import { Purchase } from "../domain/purchase.domain";
import { PurchaseRepository } from "../repositories/purchase.repository";
import { ClientService } from "./client.service";
import { ProductService } from "./product.service";
import inquirer from "inquirer";

export class PurchaseService {
  constructor(
    private purchaseRepo: PurchaseRepository,
    private clientService: ClientService,
    private productService: ProductService
) {}

  async create(): Promise<Purchase | void> {
    const clients = await this.clientService.list();
    const products = await this.productService.list();

    if (clients.length === 0 || products.length === 0) {
      console.log("Debés tener al menos un cliente y un producto para registrar una compra.");
      return;
    }

    const { clientId, productIds } = await inquirer.prompt([
      {
        type: "list",
        name: "clientId",
        message: "Seleccioná el cliente:",
        choices: clients.map(c => ({
          name: `${c.firstName} ${c.lastName}`,
          value: c._id!.toString()
        }))
      },
      {
        type: "checkbox",
        name: "productIds",
        message: "Seleccioná los productos comprados:",
        choices: products.map(p => ({
          name: `${p.name}`,
          value: p._id!.toString()
        })),
        validate: input => input.length > 0 || "Debés seleccionar al menos un producto."
      }
    ]);

    const newPurchase: Purchase = {
      clientId,
      productIds: productIds.map((id: string) => new ObjectId(id))
    };

    await this.purchaseRepo.create(newPurchase);
    console.log("Compra registrada con éxito.");
    return newPurchase;
  }

  async modify(): Promise<Purchase | void> {
    const purchases = await this.purchaseRepo.list();
    if (purchases.length === 0) {
      console.log("No hay compras registradas.");
      return;
    }

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná la compra a modificar:",
        choices: purchases.map(p => ({
          name: `Compra ID: ${p._id}`,
          value: p._id!.toString()
        }))
      }
    ]);

    const purchase = purchases.find(p => p._id?.toString() === selectedId);
    if (!purchase) {
      console.log("Compra no encontrada.");
      return;
    }

    const clients = await this.clientService.list();
    const products = await this.productService.list();

    const { clientId, productIds } = await inquirer.prompt([
      {
        type: "list",
        name: "clientId",
        message: "Seleccioná el nuevo cliente (o el mismo):",
        choices: clients.map(c => ({
          name: `${c.firstName} ${c.lastName}`,
          value: c._id!.toString()
        })),
        default: purchase.clientId
      },
      {
        type: "checkbox",
        name: "productIds",
        message: "Seleccioná los nuevos productos:",
        choices: products.map(p => ({
          name: `${p.name} ($${p.price})`,
          value: p._id!.toString()
        })),
        default: purchase.productIds.map(p => p.toString())
      }
    ]);

    const updatedPurchase: Partial<Purchase> = {
        clientId,
        productIds: productIds.map((id: string) => new ObjectId(id))
    };

    await this.purchaseRepo.modify(selectedId, updatedPurchase);
    console.log("Compra modificada con éxito.");
    return { ...purchase, ...updatedPurchase };
  }

  async list(): Promise<Purchase[]> {
    return this.purchaseRepo.list();
  }

  async delete(): Promise<string | void> {
    const purchases = await this.purchaseRepo.list();

    if (purchases.length === 0) {
      console.log("No hay compras para eliminar.");
      return;
    }

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná la compra a eliminar:",
        choices: purchases.map(p => ({
          name: `Compra ID: ${p._id}`,
          value: p._id!.toString()
        }))
      }
    ]);

    await this.purchaseRepo.delete(selectedId);
    console.log("Compra eliminada con éxito.");
    return selectedId;
  }
}
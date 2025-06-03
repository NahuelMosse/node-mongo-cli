import inquirer from "inquirer";
import { District } from "../domain/district.domain";
import { DistrictRepository } from "../repositories/district.repository";

export class DistrictService {
  constructor(private districtRepo: DistrictRepository) {}

  async create(): Promise<District> {
    const districtData = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: "Nombre de la localidad:",
        validate: (input) => input ? true : "El nombre no puede estar vacío."
      },
      {
        type: "input",
        name: "state",
        message: "Provincia o estado:",
        validate: (input) => input ? true : "La provincia no puede estar vacía."
      }
    ]);
  
    const newDistrict: District = {
      name: districtData.name,
      state: districtData.state
    };
  
    await this.districtRepo.create(newDistrict);
    console.log("Localidad creada con éxito.");
    return newDistrict;
  }

  async modify(): Promise<District | void> {
    const districts = await this.list();
  
    if (districts.length === 0) {
      console.log("No hay localidades para modificar.");
      return;
    }
  
    const choices = districts.map(d => ({
      name: `${d.name} (${d.state})`,
      value: d._id!.toString()
    }));
  
    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná la localidad a modificar:",
        choices
      }
    ]);
  
    const district = districts.find(d => d._id!.toString() === selectedId);
    if (!district) {
      console.log("Localidad no encontrada.");
      return;
    }
  
    const updatedData = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: `Nombre (${district.name}):`,
        default: district.name
      },
      {
        type: "input",
        name: "state",
        message: `Provincia o estado (${district.state}):`,
        default: district.state
      }
    ]);
  
    const updatedDistrict: Partial<District> = {
      name: updatedData.name,
      state: updatedData.state
    };
  
    await this.districtRepo.modify(selectedId, updatedDistrict);
    console.log("Localidad modificada exitosamente.");
    return { ...district, ...updatedDistrict };
  }

  async list(): Promise<District[]> {
    return this.districtRepo.list();
  }

  async delete(): Promise<string | void> {
    const districts = await this.list();

    if (districts.length === 0) {
      console.log("No hay localidades para eliminar.");
      return;
    }

    const choices = districts.map((district) => ({
      name: `${district.name} (${district.state})`,
      value: district._id?.toString() || ""
    }));

    const { selectedId } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedId",
        message: "Seleccioná la localidad a eliminar:",
        choices
      }
    ]);

    if (!selectedId) {
      console.log("ID inválido.");
      return;
    }

    await this.districtRepo.delete(selectedId);
    console.log("Localidad eliminada exitosamente.");
    return selectedId;
  }
}
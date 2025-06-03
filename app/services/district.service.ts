import { District } from "../domain/district.domain";
import { DistrictRepository } from "../repositories/district.repository";

export class DistrictService {
  constructor(private districtRepo: DistrictRepository) {}

  async create(district: District) {
    // Validaciones adicionales podrían ir acá
    return this.districtRepo.create(district);
  }

  async list(): Promise<District[]> {
    return this.districtRepo.list();
  }

  async delete(id: string) {
    return this.districtRepo.delete(id);
  }
}
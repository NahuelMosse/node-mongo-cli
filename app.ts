import { getMongoClient } from "./db/mongo";
import { District } from "./domain/district.domain";
import { ClientRepository } from "./repositories/client.repository";
import { DistrictRepository } from "./repositories/district.repository";
import { ClientService } from "./services/client.service";
import { DistrictService } from "./services/district.service";

async function main() {
  const dbClient = await getMongoClient();
  const db = dbClient.db("mi_base");

  const clientRepo = new ClientRepository(db);
  const clientService = new ClientService(clientRepo);

  const districtRepo = new DistrictRepository(db);
  const districtService = new DistrictService(districtRepo);

  // Demo: crear una localidad y un cliente
  const districtExample = { name: "Morón", state: "Buenos Aires" } as District;
  await districtService.create(districtExample);

  const districts = await districtService.list();
  const districtId = districts[0]._id!;

  const clientExample = {
    firstName: "Nahuel",
    lastName: "Mosse",
    email: "nahuelmosse@mail.com",
    districtId: districtId.toString(),
  };

  await clientService.create(clientExample);

  const clientes = await clientService.list();
  console.log("Clientes:", clientes);
}

main();
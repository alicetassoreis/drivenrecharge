import * as repository from "../repositories/phonesRepository";
import { CreatePhoneData } from "../protocols/phoneProtocol";
import { ApplicationError } from "../protocols/errorProtocol";

export async function createPhone(data: CreatePhoneData) {
  const phoneExists = await repository.findByNumber(data.number);

  if (phoneExists.rowCount) {
    const error: ApplicationError = { type: "conflict" };
    throw error;
  }

  const count = await repository.countByDocument(data.document);

  if (Number(count.rows[0].count) >= 3) {
    const error: ApplicationError = { type: "conflict" };
    throw error;
  }

  const result = await repository.insertPhone(data);
  return result.rows[0];
}

export async function listPhones(document: string) {
  const result = await repository.findByDocument(document);
  return result.rows;
}

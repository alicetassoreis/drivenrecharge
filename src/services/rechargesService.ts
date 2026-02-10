import * as phonesRepository from "../repositories/phonesRepository";
import * as rechargesRepository from "../repositories/rechargesRepository";
import { CreateRechargeData } from "../protocols/rechargeProtocol";

export async function createRecharge(data: CreateRechargeData) {
  const phone = await phonesRepository.findById(data.phoneId);
  if (!phone.rowCount) throw { type: "not_found" };

  const result = await rechargesRepository.insertRecharge(data);
  return result.rows[0];
}

export async function listRecharges(number: string) {
  const result = await rechargesRepository.findByNumber(number);
  return result.rows;
}

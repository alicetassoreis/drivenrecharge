import { db } from "../config/database";
import { Recharge, CreateRechargeData } from "../protocols/rechargeProtocol";

export async function insertRecharge(data: CreateRechargeData) {
  return db.query<Recharge>(
    `INSERT INTO recharges ("phoneId", amount)
     VALUES ($1,$2)
     RETURNING *`,
    [data.phoneId, data.amount]
  );
}

export async function findByNumber(number: string) {
  return db.query(
    `SELECT r.*
     FROM recharges r
     JOIN phones p ON p.id = r."phoneId"
     WHERE p.number=$1
     ORDER BY r."createdAt" DESC`,
    [number]
  );
}

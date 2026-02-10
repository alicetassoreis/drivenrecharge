import { db } from "../config/database";

export async function getSummary(document: string) {
  return db.query(
    `SELECT
        p.*,
        c.id as "carrierId",
        c.name as "carrierName",
        c.code as "carrierCode",
        r.id as "rechargeId",
        r.amount,
        r."createdAt" as "rechargeCreatedAt"
     FROM phones p
     JOIN carriers c ON c.id = p."carrierId"
     LEFT JOIN recharges r ON r."phoneId" = p.id
     WHERE p.document=$1
     ORDER BY p.id`,
    [document]
  );
}

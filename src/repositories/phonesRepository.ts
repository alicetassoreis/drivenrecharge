import { db } from "../config/database";
import { Phone, CreatePhoneData } from "../protocols/phoneProtocol";

export async function findByNumber(number: string) {
  return db.query<Phone>(
    `SELECT * FROM phones WHERE number=$1`,
    [number]
  );
}

export async function countByDocument(document: string) {
  return db.query<{ count: string }>(
    `SELECT COUNT(*) FROM phones WHERE document=$1`,
    [document]
  );
}

export async function insertPhone(data: CreatePhoneData) {
  return db.query<Phone>(
    `INSERT INTO phones (number, document, name, description, "carrierId")
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [data.number, data.document, data.name, data.description, data.carrierId]
  );
}

export async function findByDocument(document: string) {
  return db.query<Phone>(
    `SELECT * FROM phones WHERE document=$1`,
    [document]
  );
}

export async function findById(id: number) {
  return db.query<Phone>(
    `SELECT * FROM phones WHERE id=$1`,
    [id]
  );
}

export async function findByNumberOnly(number: string) {
  return db.query<Phone>(
    `SELECT * FROM phones WHERE number=$1`,
    [number]
  );
}

import { Request, Response } from "express";
import * as phonesService from "../services/phonesService";

type DocumentParams = {
  document: string;
};

export async function createPhone(req: Request, res: Response) {
  const phone = await phonesService.createPhone(req.body);
  res.status(201).send(phone);
}

export async function listPhones(
  req: Request<DocumentParams>,
  res: Response
) {
  const { document } = req.params;
  const phones = await phonesService.listPhones(document);
  res.send(phones);
}

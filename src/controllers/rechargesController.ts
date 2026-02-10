import { Request, Response } from "express";
import * as rechargesService from "../services/rechargesService";

type NumberParams = {
  number: string;
};

export async function createRecharge(req: Request, res: Response) {
  const recharge = await rechargesService.createRecharge(req.body);
  res.status(201).send(recharge);
}

export async function listRecharges(
  req: Request<NumberParams>,
  res: Response
) {
  const { number } = req.params;
  const recharges = await rechargesService.listRecharges(number);
  res.send(recharges);
}

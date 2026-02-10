import { Request, Response } from "express";
import * as summaryService from "../services/summaryService";

type DocumentParams = {
  document: string;
};

export async function getSummary(
  req: Request<DocumentParams>,
  res: Response
) {
  const { document } = req.params;
  const summary = await summaryService.getSummary(document);
  res.send(summary);
}

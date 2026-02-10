import { Request, Response, NextFunction } from "express";
import { ApplicationError } from "../protocols/errorProtocol";

export function errorHandler(
  error: ApplicationError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (error.type === "conflict") {
    return res.sendStatus(409);
  }

  if (error.type === "not_found") {
    return res.sendStatus(404);
  }

  console.error(error);
  res.sendStatus(500);
}

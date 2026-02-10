import { Router } from "express";
import * as controller from "../controllers/rechargesController";
import { validateSchema } from "../middlewares/validateSchemaMiddleware";
import { rechargeSchema } from "../schemas/rechargeSchema";

const rechargesRouter = Router();

rechargesRouter.post(
  "/recharges",
  validateSchema(rechargeSchema),
  controller.createRecharge
);

rechargesRouter.get(
  "/recharges/:number",
  controller.listRecharges
);

export default rechargesRouter;

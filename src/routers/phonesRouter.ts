import { Router } from "express";
import * as controller from "../controllers/phonesController";
import { validateSchema } from "../middlewares/validateSchemaMiddleware";
import { phoneSchema } from "../schemas/phoneSchema";

const phonesRouter = Router();

phonesRouter.post(
  "/phones",
  validateSchema(phoneSchema),
  controller.createPhone
);

phonesRouter.get(
  "/phones/:document",
  controller.listPhones
);

export default phonesRouter;

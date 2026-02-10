import { Router } from "express";
import * as controller from "../controllers/summaryController";

const summaryRouter = Router();

summaryRouter.get(
  "/summary/:document",
  controller.getSummary
);

export default summaryRouter;

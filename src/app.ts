import express from "express";
import cors from "cors";

import phonesRouter from "./routers/phonesRouter";
import rechargesRouter from "./routers/rechargesRouter";
import summaryRouter from "./routers/summaryRouter";
import { errorHandler } from "./middlewares/errorHandlerMiddleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use(phonesRouter);
app.use(rechargesRouter);
app.use(summaryRouter);

app.use(errorHandler);

export default app;

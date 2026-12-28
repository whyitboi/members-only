import { Router } from "express";
import * as indexController from "../controllers/indexController.js";

export const indexRouter = Router();

indexRouter.post("/login", indexController.postLogin);

indexRouter.get("/", indexController.getHome);

indexRouter.get("/login", indexController.getLogin);

// Visiting this route logs the user out
indexRouter.get("/logout", indexController.getLogout);

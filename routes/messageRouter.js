import { Router } from "express";
import * as messageController from "../controllers/messageController.js";

export const messageRouter = Router();

messageRouter.get("/new", requireAuth, messageController.getAddNewMessage);
// messageRouter.get("/new", requireAuth, messageController.postAddNewMessage);

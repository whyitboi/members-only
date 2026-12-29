import { Router } from "express";
import * as messageController from "../controllers/messageController.js";
import * as authenticate from "../config/authentication/authenticate.js";

export const messageRouter = Router();

messageRouter.get(
  "/new",
  authenticate.requireAuth,
  messageController.getAddNewMessage,
);
messageRouter.post(
  "/new",
  authenticate.requireAuth,
  messageController.postAddNewMessage,
);
messageRouter.post(
  "/:messageId/delete",
  authenticate.requireAuth,
  authenticate.requireAdmin,
  messageController.postDeleteMessage,
);

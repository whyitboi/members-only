import { Router } from "express";
import * as userController from "../controllers/userController.js";
import * as authenticate from "../config/authentication/authenticate.js";

export const userRouter = Router();

userRouter.get("/sign-up", userController.getSignUp);

userRouter.post("/sign-up", userController.postSignUp);

userRouter.get(
  "/role/:role",
  authenticate.requireAuth,
  userController.getUpdateRole,
);

userRouter.post(
  "/role/:role",
  authenticate.requireAuth,
  userController.postUpdateRole,
);

//mypasswordisLiberty%1

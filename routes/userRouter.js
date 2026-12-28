import { Router } from "express";
import * as userController from "../controllers/userController.js";

export const userRouter = Router();

userRouter.get("user/sign-up", userController.getSignUp);

userRouter.post("user/sign-up", userController.postSignUp);

//mypasswordisLiberty%1

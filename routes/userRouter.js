import { Router } from "express";
import * as userController from "../controllers/userController.js";

export const userRouter = Router();

userRouter.get("/sign-up", userController.getSignUp);

userRouter.post("/sign-up", userController.postSignUp);

userRouter.get("/user/role", userController.getAddAdmin);

userRouter.post("/user/role", userController.postAddAdmin);

//mypasswordisLiberty%1

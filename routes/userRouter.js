import { Router } from "express";
import * as userController from "../controllers/userController.js";

export const userRouter = Router();

userRouter.get("/sign-up", userController.getSignUp);

userRouter.post("/sign-up", userController.postSignUp);

userRouter.get("/role/:role", userController.getUpdateRole);

userRouter.post("/role/:role", userController.postUpdateRole);

//mypasswordisLiberty%1

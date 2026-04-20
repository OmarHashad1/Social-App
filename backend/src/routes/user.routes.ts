import Router, { Request, Response, Router as RouterType } from "express";
import { successRes } from "../utils/response.util.js";

export const userRouter: RouterType = Router();

userRouter.get("/greet", (req: Request, res: Response) => {
  successRes({ res, message: "Hi There!" });
});

import Router, { Request, Response, Router as RouterType } from "express";
import { errorRES, successRes } from "../utils/response.util.js";
import { validate } from "../middlewares/validate.middleware.js";
import { signupSchema } from "../schemas/auth.schema.js";

export const authRouter: RouterType = Router();

authRouter.post(
  "/signup",
  validate(signupSchema),
  (req: Request, res: Response) => {
    try {
      successRes({ res, message: "signup successfully" });
    } catch (err) {
      errorRES({
        res,
        message: "Cannot validate. Validation middleware error"
      });
    }
  },
);

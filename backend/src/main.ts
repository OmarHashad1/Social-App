import express, { Express, NextFunction, Request, Response } from "express";
import { PORT } from "./config.js";
import { IAppError, NotFoundException } from "./types/error.types.js";
import { authRouter } from "./routes/auth.routes.js";
export const main = async () => {
  const APP: Express = express();
  //middleware
  APP.use(express.json());

  //router middleware
  APP.use("/auth", authRouter);

  //server
  APP.all("{/*dummy}", (req: Request, res: Response) => {
    throw new NotFoundException();
  });
  APP.use(
    (error: IAppError, req: Request, res: Response, next: NextFunction) => {
      return res.status(error.statusCode).json({
        message: error.message,
        statuscode: error.statusCode,
      });
    },
  );
  APP.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
  });
};

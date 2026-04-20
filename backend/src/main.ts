import express, { Express, NextFunction, Request, Response } from "express";
import { PORT } from "./config.js";
import { IAppError, NotFoundException } from "./types/error.types.js";
import { userRouter } from "./routes/user.routes.js";
export const main = async () => {
  const APP: Express = express();
  //middleware
  APP.use(express.json());

  //router middleware
  APP.use("/user", userRouter);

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

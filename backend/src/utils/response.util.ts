import { StatusCodes } from "http-status-codes";
import { IResponse } from "../types/response.types.js";

export const successRes = ({
  res,
  message,
  statusCode = StatusCodes.OK,
}: IResponse) => {
  res.status(statusCode).json({
    message,
    statusCode
  });
};

export const errorRES = ({
  res,
  message,
  statusCode = StatusCodes.CONFLICT,
}: IResponse) => {
  res.status(statusCode).json({
    message,
        statusCode

  });
};

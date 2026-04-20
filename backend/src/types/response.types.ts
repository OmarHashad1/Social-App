import { Response } from "express";

export interface IResponse {
  res: Response;
  message: string;
  statusCode?: number;
}

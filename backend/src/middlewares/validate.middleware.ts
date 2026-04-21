import { NextFunction, Request, Response } from "express";
import * as z from "zod";

type schemaType = Partial<Record<keyof Request, z.ZodType>>;
export const validate = (schema: schemaType) => {
  const validationKeys = Object.keys(schema) as (keyof Request)[];
  return (req: Request, res: Response, next: NextFunction) => {
    const issues: z.core.$ZodIssue[] = [];
    validationKeys.map((key) => {
      if (schema[key]) {
        const validationRes = schema[key].safeParse(req[key]);
        if (!validationRes.success) {
          issues.push(...validationRes.error.issues);
        }
      }
    });
    if (issues.length > 0) {
      return res.status(400).json({ errors: issues });
    }
    return next();
  };
};

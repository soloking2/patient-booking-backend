import { ZodError } from "zod";
import AppError from "../utils/AppError.js";

export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      let error = [];
      if (result.error instanceof ZodError) {
        result.error.issues.forEach((e) => {
          error.push(`${e.path[0]} - ${e.message}`);
        });
      }
      const errors = error.join(". ");
      return next(new AppError(`${errors}`, 400));
    }
    req.body = result.data;
    next();
  };
};

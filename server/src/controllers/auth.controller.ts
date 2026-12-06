import type { Request, Response, NextFunction } from "express";
import { registerService } from "../services/auth.service.js";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.body;
    const result = await registerService([]);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

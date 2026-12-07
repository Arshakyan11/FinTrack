import type { Request, Response, NextFunction } from "express";
import { loginService, registerService } from "../services/auth.service.js";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.body;
    const result = await registerService(body);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = req.body;
    const result = await loginService(data);
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

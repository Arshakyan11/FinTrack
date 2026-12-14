import { prisma } from "../lib/prisma.js";
import type { LoginUserType, RegisterUserType } from "../types/auth.types.js";
import { errorThrower } from "../utils/errorThrower.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerService = async (data: RegisterUserType) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });
  if (existingUser) {
    errorThrower("User with this email already exists!", 409);
  }
  const securePassword = await bcrypt.hash(data.password, 12);
  await prisma.user.create({
    data: {
      username: data.username,
      email: data.email,
      password: securePassword,
    },
  });
};

export const loginService = async (data: LoginUserType) => {
  const checkUser = await prisma.user.findUnique({
    where: { email: data.email },
  });
  if (!checkUser) {
    return errorThrower("Email or Password is wrong", 401);
  }
  const isMatch = await bcrypt.compare(data.password, checkUser.password);
  if (!isMatch) {
    return errorThrower("Email or Password is wrong", 401);
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return errorThrower("JWT SECRET CODE IS MISSING IN BACKEND", 500);
  }
  const token = jwt.sign({ id: checkUser.id }, secret, { expiresIn: "1h" });
  const { id: _id, password: pass_1931r19q, ...cleanData } = checkUser;
  return {
    user: cleanData,
    token,
  };
};

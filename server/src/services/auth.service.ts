import { prisma } from "../lib/prisma.js";
import type { LoginUserType, RegisterUserType } from "../types/auth.types.js";
import bcrypt from "bcrypt";
import { errorThrower } from "../utils/errorThrower.js";
import jwt from "jsonwebtoken";

export const registerService = async (data: RegisterUserType) => {
  const checkUser = await prisma.user.findFirst({
    where: { email: data.email },
  });
  if (checkUser) {
    throw errorThrower("User with this email already exists!");
  }
  const securePassword = await bcrypt.hash(data.password, 10);
  await prisma.user.create({
    data: {
      username: data.username,
      email: data.email,
      password: securePassword,
    },
  });
};

export const loginService = async (data: LoginUserType) => {
  const existingUser = await prisma.user.findFirst({
    where: { email: data.email },
  });
  if (!existingUser) {
    return errorThrower("Email or Password is wrong", 401);
  }
  const isMatch = await bcrypt.compare(data.password, existingUser.password);

  if (!isMatch) {
    return errorThrower("Email or Password is wrong", 401);
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return errorThrower("JWT SECRET CODE IS MISSING IN BACKEND", 500);
  }
  const token = jwt.sign({ id: existingUser.id }, secret, { expiresIn: "1h" });

  const {
    id: _,
    password: _pass2419419_word19410,
    ...cleanData
  } = existingUser;

  return {
    userInfo: cleanData,
    token,
  };
};

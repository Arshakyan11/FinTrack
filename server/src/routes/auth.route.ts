import express from "express";
import { loginUser, registerUser } from "../controllers/auth.controller.js";
import { loginSchema, registerSchema } from "../validators/auth.validator.js";
import { validate } from "../middlewares/validate.middleware.js";

const route = express.Router();

route.post("/registration", validate(registerSchema), registerUser);
route.post("/login", validate(loginSchema), loginUser);

export default route;

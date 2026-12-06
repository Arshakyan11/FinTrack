import express from "express";
import { registerUser } from "../controllers/auth.controller.js";

const route = express.Router();

route.post("/registration", registerUser);

export default route;

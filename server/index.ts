import express, { type ErrorRequestHandler } from "express";
import dotenv from "dotenv";
import AuthRoute from "./src/routes/auth.route.js";
import cors from "cors";
dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: process.env.FRONTEND_LINK,
  }),
);

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: "running", message: "FinTrack API is running" });
});

app.use("/auth", AuthRoute);

//
const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const status = typeof err.status === "number" ? err.status : 500;
  return res.status(status).json({
    message: err instanceof Error ? err.message : "Something Went Wrong!!!",
  });
};

app.use(errorHandler);

const runServer = () => {
  const PORT = Number(process.env.PORT) || 8000;
  const HOST = "localhost";
  app.listen(PORT, HOST, () => {
    console.log(`SERVER CONNECTED SUCCESSFULLY http://${HOST}:${PORT}`);
  });
};
runServer();

import express, { type ErrorRequestHandler, type NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: "Running", message: "FinTrack API is running" });
});

const errorHanlder: ErrorRequestHandler = (err, req, res, next) => {
  const status = typeof err.status === "number" ? err.status : 500;
  return res.status(status).json({
    message: err instanceof Error ? err.message : "Something Wrong !!",
  });
};

app.use(errorHanlder);

const runServer = () => {
  const PORT = Number(process.env.PORT) || 8000;
  const HOST = "localhost";
  app.listen(PORT, HOST, () => {
    console.log(`SERVER IS CONNECTED SUCCESSFULLY \n http://${HOST}:${PORT}`);
  });
};

runServer();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

var corsOptions = {
  origin: "http://localhost:3000",
  optionsSuccessStatus: 200,
  credentials: true, // Allow credentials (cookies) to be sent
};

app.use(cors(corsOptions));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(cookieParser());

//routes import
import userRouter from "./routes/user.routes.js";

//routes.declaration
app.use("/users", userRouter);

export { app };

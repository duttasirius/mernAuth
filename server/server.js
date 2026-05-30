import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

// database
connectDB();

const allowedOriginals = ["http://localhost:5173", "http://localhost:5174"];

// this test
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOriginals, credentials: true }));

// api endpoint
app.get("/", (re, res) => res.send("SERVER IS WORKING"));

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

app.listen(port, () => console.log(`Server started on ${port}`));

//mongodb+srv://sagnikdutta1999:admin1234@cluster0.lv6gzjv.mongodb.net/

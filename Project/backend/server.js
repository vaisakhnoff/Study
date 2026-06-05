import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import path from 'path'

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
connectDB();

app.use(express.json());

app.use('/uploads',express.static(path.join(process.cwd(),'uploads')))


app.use("/api/auth", userRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
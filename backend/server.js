import dotenv from "dotenv";
import express from "express";
import todoRoutes from "./routes/todoRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();

app.use(express.json())

app.use("/api/todos", todoRoutes);

app.listen(5000, () => {
  connectDB();
  console.log("Server Started at http://localhost:5000");
});

import express from "express";
import dotenv from "dotenv";
import {
  getStudents,
  getStats,
  getTopStudents,
} from "./controllers/studentController.js";

dotenv.config();
const app = express();
app.use(express.json());

app.get("/students", getStudents);
app.get("/students/stats", getStats);
app.get("/students/top", getTopStudents);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

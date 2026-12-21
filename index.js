import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Student from "./modules/student.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("Public"));

app.post("/api/students", async (req, res) => {
  try {
    const { name, age, marks, class: className } = req.body;

    const student = await Student.create({
      name,
      age,
      marks,
      class: className,
    });

    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`http://localhost:${PORT}`)
    );
  })
  .catch((error) => console.log("DB error:", error.message));
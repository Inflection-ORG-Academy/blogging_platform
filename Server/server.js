import express from "express";
import cors from "cors";

import "dotenv/config";
import connectDB from "./db.js";

const app = express();

app.use(express.json());
app.use(cors());

// connect DB
connectDB();

app.get("/", (req, res) => {
  res.status(200).json({
    msg: "hello from server!!!!",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server is running on port :${PORT}`);
});

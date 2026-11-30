import express from "express";
import studentsRoutes from "./src/routes/studentRoutes.js";
import { logger } from "./src/middeware/logger.js";
import { notFound } from "./src/middeware/notFound.js";
const app = express();
const PORT = 8000;

app.use(express.json());

app.use(logger);


app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.use("/api/students", studentsRoutes);

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.1.0",
  });
});

app.use(notFound);

app.listen(PORT, () => {
  console.log(`Server started on ${PORT}`);
});

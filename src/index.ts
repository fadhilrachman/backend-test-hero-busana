import express from "express";
import cors from "cors";
import TaskRouter from "./routes/task.router";
import TaskLogRouter from "./routes/task.router";
const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.use(TaskRouter);
app.use(TaskLogRouter);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
  console.log(`Docs available at http://localhost:${PORT}/api-docs`);
});

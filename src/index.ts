import express from "express";
import cors from "cors";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
  console.log(`Docs available at http://localhost:${PORT}/api-docs`);
});

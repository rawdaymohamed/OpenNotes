import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import notesRoutes from "./routes/notes.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4001;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server is running 🚀",
  });
});
app.use("/api/notes", notesRoutes);
app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});

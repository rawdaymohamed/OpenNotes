import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import notesRoutes from "./routes/notes.routes.js";
import { connectToMongoDB } from "./config/connectToMongoDB.js";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 4002;
const HOST = process.env.HOST || "127.0.0.1";

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server is running 🚀",
  });
});
app.use("/api/notes", notesRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: "Route not found",
  });
});

const startServer = async () => {
  try {
    await connectToMongoDB();

    const server = app.listen(PORT, HOST, () => {
      console.log(`Server running at http://${HOST}:${PORT}`);
    });

    server.on("error", (error: NodeJS.ErrnoException) => {
      if (error.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use. Try another PORT in .env.`,
        );
      } else {
        console.error("Server error:", error.message);
      }

      process.exit(1);
    });
  } catch (error) {
    console.error("Failed to start server.");
    process.exit(1);
  }
};

startServer();

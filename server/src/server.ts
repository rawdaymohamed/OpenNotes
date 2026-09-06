import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import notesRoutes from "./routes/notes.routes.js";
import { connectToMongoDB } from "./config/connectToMongoDB.js";
import { createApiRateLimiter } from "./middleware/rateLimiter.middleware.js";
import { connectRedis } from "./config/redis.js";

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

const startServer = async () => {
  try {
    // 1️⃣ Database
    await connectToMongoDB();

    // 2️⃣ Redis
    await connectRedis();

    // 3️⃣ Redis-dependent middleware
    const apiRateLimiter = createApiRateLimiter();

    app.use("/api", apiRateLimiter);

    // 4️⃣ Routes
    app.use("/api/notes", notesRoutes);

    // 5️⃣ Start accepting requests
    app.listen(PORT, () => {
      console.log(`Server running at http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

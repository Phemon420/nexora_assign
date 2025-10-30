import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import authRoutes from "./router/auth_router.js";
import cartRoutes from "./router/cart_router.js";
import errorHandler from "./helper/error_handler.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const istTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

    console.log(
      `[${istTime}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`
    );
  });

  next();
});

app.use("/auth", authRoutes);
app.use("/api/cart", cartRoutes);

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("❌ Failed to connect to database. Server not started.");
    process.exit(1);
  }
};

startServer();

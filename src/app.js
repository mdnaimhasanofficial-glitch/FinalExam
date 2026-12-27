// Sob middleware ar module route ekhane jora hoy
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { apiLimiter } from "./middlewares/rateLimit.middleware.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/users/user.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use("/api", apiLimiter);

app.get("/", (req, res) => res.json({ success: true, message: "Server is running" }));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
// Notun module hole ekhane add korben, e.g. app.use("/api/products", productRoutes);

app.use(notFound); // kono route na mille
app.use(errorHandler); // sobar seshe thakte hobe

export default app;

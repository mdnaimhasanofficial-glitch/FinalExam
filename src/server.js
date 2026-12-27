// Server ekhan theke start hoy: env load -> database connect -> listen
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 3000;

try {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET .env file e nei");
  await connectDB();
  app.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));
} catch (error) {
  console.error("Server start hoyni:", error.message);
  process.exit(1);
}

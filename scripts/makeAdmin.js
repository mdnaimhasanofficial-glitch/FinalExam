// Use: npm run make-admin -- you@example.com   (age oi email diye register korun)
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../src/config/db.js";
import User from "../src/modules/users/user.model.js";

const email = process.argv[2]?.toLowerCase();
await connectDB();
const user = email && (await User.findOneAndUpdate({ email }, { role: "admin" }));
console.log(user ? `${email} is now admin` : "User not found. Email thik kore din.");
await mongoose.disconnect();

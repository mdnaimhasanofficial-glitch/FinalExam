import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../users/user.model.js";
import ApiError from "../../utils/ApiError.js";

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });

// Client ke password chara user pathai
const toPublic = ({ _id, name, email, role, avatar }) => ({ _id, name, email, role, avatar });

export const register = async ({ name, email, password }) => {
  // role ichcha kore nei na, noile je keu admin hoye jete parto
  if (typeof email !== "string" || typeof password !== "string")
    throw new ApiError(400, "Name, email and password are required");
  if (password.length < 8) throw new ApiError(400, "Password must be at least 8 characters");

  if (await User.exists({ email: email.trim().toLowerCase() }))
    throw new ApiError(409, "Email already registered");

  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  return { user: toPublic(user), token: signToken(user._id) };
};

export const login = async ({ email, password }) => {
  if (typeof email !== "string" || typeof password !== "string")
    throw new ApiError(400, "Email and password are required");

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password)))
    throw new ApiError(401, "Invalid email or password");

  return { user: toPublic(user), token: signToken(user._id) };
};

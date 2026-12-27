import jwt from "jsonwebtoken";
import User from "../modules/users/user.model.js";
import ApiError from "../utils/ApiError.js";

// protect: token thik thakle req.user e logged-in user boshay
export const protect = async (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) throw new ApiError(401, "Please login first");

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new ApiError(401, "Session expired, please login again");
  }

  req.user = await User.findById(payload.id);
  if (!req.user) throw new ApiError(401, "User no longer exists");
  next();
};

// authorize("admin"): sudhu ei role gulo dhukte parbe. protect er pore bosate hobe
export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) throw new ApiError(403, "You are not allowed to do this");
  next();
};

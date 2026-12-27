// Service = database er kaj
import User from "./user.model.js";

export const getAllUsers = () => User.find().sort("-createdAt");

// Controller = request nibe, response dibe
import * as userService from "./user.service.js";

export const getUsers = async (req, res) => {
  res.json({ success: true, data: await userService.getAllUsers() });
};

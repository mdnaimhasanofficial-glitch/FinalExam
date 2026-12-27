import * as authService from "./auth.service.js";

export const register = async (req, res) => {
  res.status(201).json({ success: true, data: await authService.register(req.body ?? {}) });
};

export const login = async (req, res) => {
  res.json({ success: true, data: await authService.login(req.body ?? {}) });
};

export const me = async (req, res) => {
  res.json({ success: true, data: req.user });
};

// JWT server e save thake na, tai logout mane client token muche felbe
export const logout = async (req, res) => {
  res.json({ success: true, message: "Logged out" });
};

import { registerUser, loginUser } from "../services/authService.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

export const register = async (req, res, next) => {
  try {
    const data = await registerUser(req.body);
    res.cookie("token", data.token, cookieOptions);
    res.status(201).json({ success: true, ...data });
  } catch (error) {
    if (error.message === "Email already registered") {
      res.status(409);
      error.message = "Email already exists";
    }
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const data = await loginUser(req.body.email, req.body.password);
    res.cookie("token", data.token, cookieOptions);
    res.json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out successfully" });
};

export const checkAuth = (req, res) => {
  res.json({ success: true, user: req.user });
};

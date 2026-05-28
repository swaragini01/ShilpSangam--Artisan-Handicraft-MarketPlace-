import bcrypt from "bcrypt";
import User from "../models/UserModel.js";
import Artisan from "../models/ArtisanModel.js";
import { generateToken } from "../utils/generateToken.js";

export const registerUser = async (data) => {
  const existingUser = await User.findOne({ email: data.email });

  if (existingUser) {
    throw new Error("Email already registered");
  }

  const hashedPassword = await hashPassword(data.password);
  const role = data.role === "artisan" ? "artisan" : "buyer";
  const user = await User.create({ ...data, role, password: hashedPassword });
  const token = generateJWT(user);

  return {
    user,
    token,
    kycRequired: role === "artisan",
    nextStep: role === "artisan" ? "/kyc" : "/login"
  };
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) throw new Error("Invalid email or password");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid email or password");

  const token = generateJWT(user);
  const artisan = user.role === "artisan" ? await Artisan.findOne({ userId: user._id }) : null;
  const userPayload = user.toJSON();
  userPayload.kycStatus = user.role === "artisan" ? artisan?.kycStatus || "incomplete" : "not-required";
  userPayload.artisanProfile = artisan || null;

  return { user: userPayload, token };
};

export const hashPassword = async (password) => {
  if (!password) {
    throw new Error("Password is required");
  }

  return bcrypt.hash(password, 10);
};

export const generateJWT = (user) => generateToken(user);

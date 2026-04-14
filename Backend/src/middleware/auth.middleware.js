import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// PROTECT
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      res.status(401);
      throw new Error("No token provided");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }

    req.user = user;

    next();
  } catch (error) {
    res.status(401);
    next(error);
  }
};

// ADMIN ONLY
export const adminOnly = (req, res, next) => {
  if (!req.user) {
    res.status(401);
    return next(new Error("Not authorized"));
  }

  if (req.user.role !== "admin") {
    res.status(403);
    return next(new Error("Admin access only"));
  }

  next();
};
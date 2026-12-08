import jwt from "jsonwebtoken";
import User from "./models/User.js";

export async function getUserFromToken(token) {
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);

    return user;
  } catch (error) {
    return null;
  }
}

export function requireAuth(user) {
  if (!user) {
    throw new Error("Please login first");
  }

  return user;
}

export function requireRole(user, role) {
  requireAuth(user);

  if (user.role !== role) {
    throw new Error("You are not authorized");
  }

  return user;
}
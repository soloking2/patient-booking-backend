import env_ from "../config/env.js";
import { prisma } from "../config/prisma.js";

import AppError from "../utils/AppError.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer")) {
      throw new AppError("Access denied. No token provided", 401);
    }
    const token = authHeader.split(" ")[1];

    //verify token
    const decoded = jwt.verify(token, env_().JWT_SECRET);

    //Find user in database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });
    if (!user) {
      throw new AppError("User not found", 401);
    }

    //Attach user to request object
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return next(new AppError("Invalid token", 401));
    }
    if (error.name === "TokenExpiredError") {
      return next(new AppError("Token expired", 401));
    }
    next(error);
  }
};

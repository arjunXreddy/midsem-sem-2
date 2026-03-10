import {
  response,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import jwt from "jsonwebtoken";
import ENV from "./config";
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../db";

declare global {
  namespace Express {
    interface Request {
      userId: string;
    }
  }
}

export const AuthMidd = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const data = req.headers.authorization;
  if (!data) {
    return res.status(400).json({
      message: "token does not found",
    });
  }
  const token = data.split(" ")[1];
  if (!token) {
    return res.status(400).json({
      message: "token does not found",
    });
  }
  const userId = jwt.verify(token, ENV.JWT_SECRET) as string;
  const userid = Number(userId);

  const existingUser = await prisma.user.findUnique({ where: { id: userid } });
  if (!existingUser) {
    return res.status(404).json({
      message: "invalid Token",
    });
  }
  req.userId = userId;
  next();
};

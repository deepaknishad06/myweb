import { timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../config/env.js";

declare global {
  namespace Express {
    interface Request {
      adminId?: string;
    }
  }
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function requireClientOrigin(request: Request, response: Response, next: NextFunction) {
  const origin = request.get("origin");
  if (!origin || !safeEqual(origin, env.CLIENT_ORIGIN)) {
    response.status(403).json({ message: "Request origin is not allowed." });
    return;
  }
  next();
}

export function requireAdmin(request: Request, response: Response, next: NextFunction) {
  const token = request.cookies?.admin_session;
  if (typeof token !== "string" || !env.JWT_SECRET) {
    response.status(401).json({ message: "Sign in to continue." });
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { issuer: "perfect-web-dev" });
    if (typeof payload === "string" || typeof (payload as JwtPayload).sub !== "string") {
      response.status(401).json({ message: "Your session is invalid. Sign in again." });
      return;
    }
    request.adminId = (payload as JwtPayload).sub;
    next();
  } catch {
    response.status(401).json({ message: "Your session has expired. Sign in again." });
  }
}

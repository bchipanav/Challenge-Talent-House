import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
  };
}

const JWT_SECRET =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  // Try to get token from cookie first
  let token = req.cookies?.auth_token;

  // If not in cookie, try Authorization header (for backward compatibility)
  if (!token) {
    const authHeader = req.headers.authorization;
    token = authHeader?.split(" ")[1]; // Bearer TOKEN
  }

  if (!token) {
    res.status(401).json({
      error: "Unauthorized",
      message: "No token provided. Please login first.",
    });
    return;
  }

  jwt.verify(
    token,
    JWT_SECRET,
    (
      err: jwt.VerifyErrors | null,
      decoded: jwt.JwtPayload | string | undefined
    ) => {
      if (err) {
        res.status(403).json({
          error: "Forbidden",
          message: "Invalid or expired token. Please login again.",
        });
        return;
      }

      if (decoded && typeof decoded === "object" && "id" in decoded) {
        req.user = {
          id: decoded.id as string,
          username: decoded.username as string,
        };
      }
      next();
    }
  );
};

export default authenticateToken;

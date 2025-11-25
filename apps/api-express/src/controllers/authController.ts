import type { Request, Response } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { ADMIN_PASSWORD_HASH } from "../utils/passwordHash";

const JWT_SECRET: string =
  process.env.JWT_SECRET || "your-secret-key-change-in-production";
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || "24h";

// Usuarios en memoria (en producción usar base de datos)
// Username: admin, Password: admin123
const users = [
  {
    id: "1",
    username: "admin",
    // Password: admin123 (hasheada con bcrypt, salt rounds: 10)
    password: ADMIN_PASSWORD_HASH,
  },
];

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({
        error: "Bad Request",
        message: "Username and password are required",
      });
      return;
    }

    // Buscar usuario
    const user = users.find((u) => u.username === username);
    if (!user) {
      res.status(401).json({
        error: "Unauthorized",
        message: "Invalid credentials",
      });
      return;
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      res.status(401).json({
        error: "Unauthorized",
        message: "Invalid credentials",
      });
      return;
    }

    // Generar JWT
    const payload = { id: user.id, username: user.username };
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    } as SignOptions);

    // Set httpOnly cookie
    const maxAge = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    res.cookie("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
      sameSite: "lax",
      maxAge: maxAge,
      path: "/",
    });

    res.status(200).json({
      success: true,
      token, // Still return in response for compatibility
      user: {
        id: user.id,
        username: user.username,
      },
      expiresIn: JWT_EXPIRES_IN,
    });
  } catch (error) {
    console.error("Error in login:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const verifyToken = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: "Token is valid",
  });
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    // Clear the cookie
    res.clearCookie("auth_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Error in logout:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

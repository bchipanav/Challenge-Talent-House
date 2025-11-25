import { Router } from "express";
import { calculateMatrixStatistics } from "../controllers/statisticsController";
import { login, logout, verifyToken } from "../controllers/authController";
import { authenticateToken } from "../middleware/auth";

const router = Router();

// Public endpoints
router.post("/auth/login", login);
router.post("/auth/logout", logout);
router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "api-express",
    timestamp: new Date().toISOString(),
  });
});

// Protected endpoints - require JWT authentication
router.post(
  "/matrices/statistics",
  authenticateToken,
  calculateMatrixStatistics
);
router.get("/auth/verify", authenticateToken, verifyToken);

export default router;

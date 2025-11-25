import request from "supertest";
import express, { type Application } from "express";
import cors from "cors";
import routes from "../../routes";
import jwt from "jsonwebtoken";

// Helper to create app instance
function createApp(): Application {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use("/api", routes);
  return app;
}

// Helper to generate JWT token
function generateToken(): string {
  return jwt.sign(
    { id: "1", username: "admin" },
    process.env.JWT_SECRET || "your-secret-key-change-in-production",
    { expiresIn: "1h" }
  );
}

describe("API Integration Tests", () => {
  let app: Application;

  beforeAll(() => {
    app = createApp();
  });

  describe("Health Check", () => {
    it("should return health status", async () => {
      const response = await request(app).get("/api/health");

      expect(response.status).toBe(200);
      expect(response.body.status).toBe("ok");
      expect(response.body.service).toBe("api-express");
    });
  });

  describe("Authentication", () => {
    it("should login with valid credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({
        username: "admin",
        password: "admin123",
      });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({
        username: "admin",
        password: "wrongpassword",
      });

      expect(response.status).toBe(401);
      expect(response.body.success).toBeUndefined();
    });

    it("should reject request without credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({});

      expect(response.status).toBe(400);
    });
  });

  describe("Protected Endpoints", () => {
    let token: string;

    beforeEach(() => {
      token = generateToken();
    });

    describe("POST /api/matrices/statistics", () => {
      it("should calculate matrix statistics with valid token", async () => {
        const response = await request(app)
          .post("/api/matrices/statistics")
          .set("Authorization", `Bearer ${token}`)
          .send({
            matrices: [
              [
                [1, 0, 0],
                [0, 2, 0],
                [0, 0, 3],
              ],
              [
                [4, 5],
                [6, 7],
              ],
            ],
          });

        expect(response.status).toBe(200);
        expect(response.body.maximum).toBe(7);
        expect(response.body.minimum).toBe(0);
        expect(response.body.diagonalMatrices).toBeDefined();
        expect(response.body.diagonalMatrices).toHaveLength(2);
      });

      it("should reject request without token", async () => {
        const response = await request(app)
          .post("/api/matrices/statistics")
          .send({
            matrices: [
              [
                [1, 2],
                [3, 4],
              ],
            ],
          });

        expect(response.status).toBe(401);
      });
    });

    describe("GET /api/auth/verify", () => {
      it("should verify valid token", async () => {
        const response = await request(app)
          .get("/api/auth/verify")
          .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
      });

      it("should reject invalid token", async () => {
        const response = await request(app)
          .get("/api/auth/verify")
          .set("Authorization", "Bearer invalid-token");

        expect(response.status).toBe(403);
      });
    });
  });
});

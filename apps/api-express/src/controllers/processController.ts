import type { Request, Response } from "express";
import type { Matrix, ProcessResponse } from "../types";
import { calculateMatrixStatistics } from "../services/statistics";

/**
 * Process endpoint: Receives rotated matrix from Go API
 * Calculates basic statistics and returns them
 */
export const processMatrix = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { matrix }: Matrix = req.body;

    // Validate input
    if (!matrix || !Array.isArray(matrix) || matrix.length === 0) {
      res.status(400).json({
        error: "Invalid matrix: matrix must be a non-empty 2D array",
      });
      return;
    }

    // Validate matrix structure
    const firstRowLength = matrix[0]?.length;
    if (!firstRowLength) {
      res.status(400).json({
        error: "Invalid matrix: matrix rows cannot be empty",
      });
      return;
    }

    for (let i = 0; i < matrix.length; i++) {
      if (!Array.isArray(matrix[i])) {
        res.status(400).json({
          error: `Invalid matrix: row ${i} is not an array`,
        });
        return;
      }
      if (matrix[i].length !== firstRowLength) {
        res.status(400).json({
          error: "Invalid matrix: all rows must have the same length",
        });
        return;
      }
    }

    // Calculate statistics
    const statistics = calculateMatrixStatistics(matrix);

    // Return only statistics to Go API (Go already has the rotated matrix)
    const response: ProcessResponse = {
      received: true,
      statistics,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error processing matrix:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

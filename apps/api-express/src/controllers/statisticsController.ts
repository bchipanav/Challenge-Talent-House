import type { Request, Response } from "express";
import type {
  MatrixStatisticsRequest,
  MatrixStatisticsResponse,
} from "../types";
import { calculateAdditionalStatistics } from "../services/statistics";
import { checkDiagonalMatrices } from "../services/matrix";

/**
 * Matrix statistics endpoint: Calculates statistics for matrices
 * Calculates maximum, minimum, average, total sum, and checks for diagonal matrices
 */
export const calculateMatrixStatistics = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { matrices }: MatrixStatisticsRequest = req.body;

    // Validate input
    if (!matrices || !Array.isArray(matrices) || matrices.length === 0) {
      res.status(400).json({
        error: "Invalid input: matrices must be a non-empty array of matrices",
      });
      return;
    }

    // Validate each matrix
    for (let i = 0; i < matrices.length; i++) {
      const matrix = matrices[i];
      if (!Array.isArray(matrix) || matrix.length === 0) {
        res.status(400).json({
          error: `Invalid matrix at index ${i}: must be a non-empty 2D array`,
        });
        return;
      }
    }

    // Calculate additional statistics
    const { maximum, minimum, average, totalSum } =
      calculateAdditionalStatistics(matrices);

    // Check for diagonal matrices
    const diagonalMatrices = checkDiagonalMatrices(matrices);
    const hasAnyDiagonal = diagonalMatrices.some((m) => m.isDiagonal);

    const response: MatrixStatisticsResponse = {
      maximum,
      minimum,
      average,
      totalSum,
      diagonalMatrices,
      hasAnyDiagonal,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error calculating additional statistics:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

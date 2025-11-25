import { isDiagonalMatrix, checkDiagonalMatrices } from "../matrix";

describe("Matrix Service", () => {
  describe("isDiagonalMatrix", () => {
    it("should return true for a diagonal matrix", () => {
      const matrix = [
        [1, 0, 0],
        [0, 2, 0],
        [0, 0, 3],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(true);
    });

    it("should return false for a non-diagonal matrix", () => {
      const matrix = [
        [1, 2],
        [3, 4],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(false);
    });

    it("should return false for non-square matrix", () => {
      const matrix = [
        [1, 0, 0],
        [0, 2, 0],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(false);
    });

    it("should return true for 1x1 diagonal matrix", () => {
      const matrix = [[5]];
      expect(isDiagonalMatrix(matrix)).toBe(true);
    });

    it("should return true for matrix with zeros on diagonal", () => {
      const matrix = [
        [0, 0],
        [0, 0],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(true);
    });

    it("should return false for empty matrix", () => {
      const matrix: number[][] = [];
      expect(isDiagonalMatrix(matrix)).toBe(false);
    });

    it("should handle matrix with very small non-zero values", () => {
      const matrix = [
        [1, 0.0000001],
        [0, 2],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(false);
    });

    it("should return true for identity matrix", () => {
      const matrix = [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ];
      expect(isDiagonalMatrix(matrix)).toBe(true);
    });
  });

  describe("checkDiagonalMatrices", () => {
    it("should check multiple matrices correctly", () => {
      const matrices = [
        [
          [1, 0],
          [0, 2],
        ],
        [
          [1, 2],
          [3, 4],
        ],
        [
          [5, 0, 0],
          [0, 6, 0],
          [0, 0, 7],
        ],
      ];
      const result = checkDiagonalMatrices(matrices);

      expect(result).toHaveLength(3);
      expect(result[0].isDiagonal).toBe(true);
      expect(result[0].index).toBe(0);
      expect(result[1].isDiagonal).toBe(false);
      expect(result[1].index).toBe(1);
      expect(result[2].isDiagonal).toBe(true);
      expect(result[2].index).toBe(2);
    });

    it("should handle empty array", () => {
      const matrices: number[][][] = [];
      const result = checkDiagonalMatrices(matrices);

      expect(result).toHaveLength(0);
    });

    it("should preserve matrix references", () => {
      const matrices = [
        [
          [1, 0],
          [0, 2],
        ],
      ];
      const result = checkDiagonalMatrices(matrices);

      expect(result[0].matrix).toBe(matrices[0]);
    });
  });
});

import {
  calculateMatrixStatistics,
  calculateAdditionalStatistics,
} from "../statistics";

describe("Statistics Service", () => {
  describe("calculateMatrixStatistics", () => {
    it("should calculate statistics for a valid matrix", () => {
      const matrix = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      const result = calculateMatrixStatistics(matrix);

      expect(result.rows).toBe(2);
      expect(result.cols).toBe(3);
      expect(result.totalElements).toBe(6);
      expect(result.sum).toBe(21);
      expect(result.average).toBe(3.5);
    });

    it("should handle empty matrix", () => {
      const matrix: number[][] = [];
      const result = calculateMatrixStatistics(matrix);

      expect(result.rows).toBe(0);
      expect(result.cols).toBe(0);
      expect(result.totalElements).toBe(0);
      expect(result.sum).toBe(0);
      expect(result.average).toBe(0);
    });

    it("should handle matrix with negative numbers", () => {
      const matrix = [
        [-1, -2],
        [-3, -4],
      ];
      const result = calculateMatrixStatistics(matrix);

      expect(result.sum).toBe(-10);
      expect(result.average).toBe(-2.5);
    });

    it("should handle matrix with decimals", () => {
      const matrix = [
        [1.5, 2.5],
        [3.5, 4.5],
      ];
      const result = calculateMatrixStatistics(matrix);

      expect(result.sum).toBe(12);
      expect(result.average).toBe(3);
    });

    it("should handle single element matrix", () => {
      const matrix = [[5]];
      const result = calculateMatrixStatistics(matrix);

      expect(result.rows).toBe(1);
      expect(result.cols).toBe(1);
      expect(result.sum).toBe(5);
      expect(result.average).toBe(5);
    });
  });

  describe("calculateAdditionalStatistics", () => {
    it("should calculate statistics for multiple matrices", () => {
      const matrices = [
        [
          [1, 2],
          [3, 4],
        ],
        [
          [5, 6],
          [7, 8],
        ],
      ];
      const result = calculateAdditionalStatistics(matrices);

      expect(result.maximum).toBe(8);
      expect(result.minimum).toBe(1);
      expect(result.totalSum).toBe(36);
      expect(result.average).toBe(4.5);
    });

    it("should handle empty matrices array", () => {
      const matrices: number[][][] = [];
      const result = calculateAdditionalStatistics(matrices);

      expect(result.maximum).toBe(0);
      expect(result.minimum).toBe(0);
      expect(result.totalSum).toBe(0);
      expect(result.average).toBe(0);
    });

    it("should find correct maximum and minimum across matrices", () => {
      const matrices = [
        [
          [1, 5],
          [3, 2],
        ],
        [
          [10, 7],
          [4, 8],
        ],
        [
          [-5, 0],
          [3, 1],
        ],
      ];
      const result = calculateAdditionalStatistics(matrices);

      expect(result.maximum).toBe(10);
      expect(result.minimum).toBe(-5);
    });

    it("should handle single matrix", () => {
      const matrices = [
        [
          [1, 2, 3],
          [4, 5, 6],
        ],
      ];
      const result = calculateAdditionalStatistics(matrices);

      expect(result.maximum).toBe(6);
      expect(result.minimum).toBe(1);
      expect(result.totalSum).toBe(21);
      expect(result.average).toBe(3.5);
    });
  });
});

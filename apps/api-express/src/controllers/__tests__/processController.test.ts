import { Request, Response } from "express";
import { processMatrix } from "../processController";
import * as statisticsService from "../../services/statistics";

// Mock the statistics service
jest.mock("../../services/statistics");

describe("ProcessController", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let responseJson: jest.Mock;
  let responseStatus: jest.Mock;

  beforeEach(() => {
    responseJson = jest.fn();
    responseStatus = jest.fn().mockReturnValue({ json: responseJson });
    mockResponse = {
      status: responseStatus,
      json: responseJson,
    };
    mockRequest = {
      body: {},
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("processMatrix", () => {
    it("should process valid matrix successfully", async () => {
      const matrix = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      mockRequest.body = { matrix };

      const mockStatistics = {
        rows: 2,
        cols: 3,
        totalElements: 6,
        sum: 21,
        average: 3.5,
      };

      (
        statisticsService.calculateMatrixStatistics as jest.Mock
      ).mockReturnValue(mockStatistics);

      await processMatrix(mockRequest as Request, mockResponse as Response);

      expect(statisticsService.calculateMatrixStatistics).toHaveBeenCalledWith(
        matrix
      );
      expect(responseStatus).toHaveBeenCalledWith(200);
      expect(responseJson).toHaveBeenCalledWith({
        received: true,
        statistics: mockStatistics,
      });
    });

    it("should return 400 for missing matrix", async () => {
      mockRequest.body = {};

      await processMatrix(mockRequest as Request, mockResponse as Response);

      expect(responseStatus).toHaveBeenCalledWith(400);
      expect(responseJson).toHaveBeenCalledWith({
        error: "Invalid matrix: matrix must be a non-empty 2D array",
      });
    });

    it("should return 400 for empty matrix", async () => {
      mockRequest.body = { matrix: [] };

      await processMatrix(mockRequest as Request, mockResponse as Response);

      expect(responseStatus).toHaveBeenCalledWith(400);
    });

    it("should return 400 for invalid matrix structure", async () => {
      mockRequest.body = { matrix: [[1, 2], [3]] }; // Different row lengths

      await processMatrix(mockRequest as Request, mockResponse as Response);

      expect(responseStatus).toHaveBeenCalledWith(400);
    });

    it("should handle errors gracefully", async () => {
      mockRequest.body = {
        matrix: [
          [1, 2],
          [3, 4],
        ],
      };
      (
        statisticsService.calculateMatrixStatistics as jest.Mock
      ).mockImplementation(() => {
        throw new Error("Test error");
      });

      await processMatrix(mockRequest as Request, mockResponse as Response);

      expect(responseStatus).toHaveBeenCalledWith(500);
    });
  });
});

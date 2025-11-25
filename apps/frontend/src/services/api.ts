import axios from "axios";

const API_GO_URL = import.meta.env.VITE_API_GO_URL || "http://localhost:3001";

const apiGo = axios.create({
  baseURL: API_GO_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Include cookies in requests
});

// Response interceptor to handle 401 errors
const handleUnauthorized = (error: any) => {
  if (error?.response?.status === 401 || error?.response?.status === 403) {
    // Token expired or invalid, redirect to login
    window.location.href = "/";
  }
  return Promise.reject(error);
};

apiGo.interceptors.response.use((response) => response, handleUnauthorized);

export interface Matrix {
  matrix: number[][];
}

export interface MatrixStatisticsResponse {
  maximum: number;
  minimum: number;
  average: number;
  totalSum: number;
  diagonalMatrices: {
    index: number;
    isDiagonal: boolean;
    matrix: number[][];
  }[];
  hasAnyDiagonal: boolean;
}

export interface MatrixAnalysisResponse {
  original: number[][];
  rotated: number[][];
  statistics?: MatrixStatisticsResponse;
  sent: boolean;
  message: string;
}

export const matrixApi = {
  rotateMatrix: async (matrix: number[][]): Promise<MatrixAnalysisResponse> => {
    const response = await apiGo.post<MatrixAnalysisResponse>(
      "/matrices/rotate",
      {
        matrix,
      }
    );
    return response.data;
  },
};

export default { matrixApi };

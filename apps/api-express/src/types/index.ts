export interface Matrix {
  matrix: number[][];
}

export interface ProcessResponse {
  received: boolean;
  statistics: {
    rows: number;
    cols: number;
    totalElements: number;
    sum: number;
    average: number;
  };
}

export interface MatrixStatisticsRequest {
  // Recibe matrices directamente para calcular estadísticas
  matrices: number[][][];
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

/**
 * Calculate basic statistics for a single matrix
 */
export function calculateMatrixStatistics(matrix: number[][]): {
  rows: number;
  cols: number;
  totalElements: number;
  sum: number;
  average: number;
} {
  if (!matrix || matrix.length === 0) {
    return {
      rows: 0,
      cols: 0,
      totalElements: 0,
      sum: 0,
      average: 0,
    };
  }

  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;
  let sum = 0;
  let totalElements = 0;

  for (const row of matrix) {
    for (const value of row) {
      sum += value;
      totalElements++;
    }
  }

  const average = totalElements > 0 ? sum / totalElements : 0;

  return {
    rows,
    cols,
    totalElements,
    sum,
    average,
  };
}

/**
 * Calculate additional statistics across multiple matrices
 */
export function calculateAdditionalStatistics(matrices: number[][][]): {
  maximum: number;
  minimum: number;
  average: number;
  totalSum: number;
} {
  if (!matrices || matrices.length === 0) {
    return {
      maximum: 0,
      minimum: 0,
      average: 0,
      totalSum: 0,
    };
  }

  let maximum = Number.NEGATIVE_INFINITY;
  let minimum = Number.POSITIVE_INFINITY;
  let totalSum = 0;
  let totalElements = 0;

  for (const matrix of matrices) {
    for (const row of matrix) {
      for (const value of row) {
        if (value > maximum) {
          maximum = value;
        }
        if (value < minimum) {
          minimum = value;
        }
        totalSum += value;
        totalElements++;
      }
    }
  }

  const average = totalElements > 0 ? totalSum / totalElements : 0;

  return {
    maximum,
    minimum,
    average,
    totalSum,
  };
}

/**
 * Check if a matrix is diagonal
 * A matrix is diagonal if all elements outside the main diagonal are zero
 */
export function isDiagonalMatrix(matrix: number[][]): boolean {
  if (!matrix || matrix.length === 0) {
    return false;
  }

  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;

  // A matrix must be square to be diagonal
  if (rows !== cols) {
    return false;
  }

  // Check all elements: if i !== j, the value must be 0
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (i !== j && Math.abs(matrix[i][j]) > Number.EPSILON) {
        return false;
      }
    }
  }

  return true;
}

/**
 * Check multiple matrices and return which ones are diagonal
 */
export function checkDiagonalMatrices(
  matrices: number[][][]
): Array<{ index: number; isDiagonal: boolean; matrix: number[][] }> {
  return matrices.map((matrix, index) => ({
    index,
    isDiagonal: isDiagonalMatrix(matrix),
    matrix,
  }));
}

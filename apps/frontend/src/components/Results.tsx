import { useState } from "react";
import { matrixApi, type MatrixAnalysisResponse } from "../services/api";
import "./Results.css";

function ResultPage() {
  const [matrix, setMatrix] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatrixAnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const parseMatrix = (input: string): number[][] | null => {
    try {
      const trimmed = input.trim();
      if (!trimmed) return null;

      // Try to parse as JSON first
      if (trimmed.startsWith("[")) {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed) && Array.isArray(parsed[0])) {
          return parsed;
        }
      }

      // Parse as space/newline separated values
      const rows = trimmed.split("\n").filter((row) => row.trim());
      const parsed = rows.map((row) => {
        const values = row
          .trim()
          .split(/\s+/)
          .map((v) => Number.parseFloat(v))
          .filter((v) => !Number.isNaN(v));
        return values;
      });

      if (parsed.length === 0 || parsed[0].length === 0) return null;
      return parsed;
    } catch {
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const parsedMatrix = parseMatrix(matrix);
    if (!parsedMatrix) {
      setError("Por favor ingresa una matriz válida");
      return;
    }

    setLoading(true);
    try {
      // Llamar solo a la API de Go, que internamente llama a Express
      const response = await matrixApi.rotateMatrix(parsedMatrix);
      setResult(response);
    } catch (err: unknown) {
      const error = err as {
        response?: { data?: { error?: string } };
        message?: string;
      };
      setError(
        error.response?.data?.error ||
          error.message ||
          "Error al procesar la matriz"
      );
    } finally {
      setLoading(false);
    }
  };

  const formatMatrix = (mat: number[][]): string => {
    return JSON.stringify(mat, null, 2);
  };

  return (
    <div className="matrix-rotation">
      <div className="card">
        <p className="description">
          Ingresa una matriz y obtén la matriz rotada junto con sus
          estadísticas:
        </p>

        <form onSubmit={handleSubmit} className="matrix-form">
          <div className="form-group">
            <label htmlFor="matrix-input">
              Matriz (formato JSON o valores separados por espacios)
            </label>
            <textarea
              id="matrix-input"
              value={matrix}
              onChange={(e) => setMatrix(e.target.value)}
              placeholder="Ejemplo: [[1, 2, 3], [4, 5, 6]] o&#10;1 2 3&#10;4 5 6"
              rows={6}
              disabled={loading}
            />
            <small>
              Puedes ingresar la matriz como JSON o con valores separados por
              espacios y filas por saltos de línea
            </small>
          </div>

          <button type="submit" disabled={loading || !matrix.trim()}>
            {loading ? "Procesando..." : "Ejecutar"}
          </button>
        </form>

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result">
            <h3>Resultado</h3>

            <div className="result-section">
              <h4>Matriz Original</h4>
              <div className="matrix-display">
                <pre>{formatMatrix(result.original)}</pre>
              </div>
            </div>

            <div className="result-section">
              <h4>Matriz Rotada</h4>
              <div className="matrix-display">
                <pre>{formatMatrix(result.rotated)}</pre>
              </div>
            </div>

            {result?.statistics && (
              <div className="result-section">
                <h4>Estadísticas</h4>
                <div className="statistics-grid additional-stats-grid">
                  <div className="stat-item highlight">
                    <span className="stat-label">Valor Máximo:</span>
                    <span className="stat-value">
                      {result.statistics.maximum}
                    </span>
                  </div>
                  <div className="stat-item highlight">
                    <span className="stat-label">Valor Mínimo:</span>
                    <span className="stat-value">
                      {result.statistics.minimum}
                    </span>
                  </div>
                  <div className="stat-item highlight">
                    <span className="stat-label">Promedio:</span>
                    <span className="stat-value">
                      {result.statistics.average.toFixed(2)}
                    </span>
                  </div>
                  <div className="stat-item highlight">
                    <span className="stat-label">Suma Total:</span>
                    <span className="stat-value">
                      {result.statistics.totalSum}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultPage;

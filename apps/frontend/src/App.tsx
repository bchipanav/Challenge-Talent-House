import { useState, useEffect } from "react";
import ResultPage from "./components/Results";
import Login from "./components/Login";
import { isAuthenticated, logout } from "./services/auth";
import "./App.css";

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const authStatus = await isAuthenticated();
      setAuthenticated(authStatus);
      setChecking(false);
    };
    checkAuth();
  }, []);

  const handleLoginSuccess = () => {
    setAuthenticated(true);
  };

  const handleLogout = async () => {
    await logout();
    setAuthenticated(false);
  };

  if (checking) {
    return (
      <div className="app">
        <div className="loading">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔢 Coding Challenge</h1>
        <p>Challenge Talent House - Operaciones y estadísticas de matrices</p>
        {authenticated && (
          <button type="button" className="logout-btn" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        )}
      </header>

      <main className="app-main">
        {authenticated ? (
          <ResultPage />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
      </main>
    </div>
  );
}

export default App;

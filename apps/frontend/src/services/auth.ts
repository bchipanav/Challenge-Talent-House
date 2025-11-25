const API_GO_URL = import.meta.env.VITE_API_GO_URL || "http://localhost:3001";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    username: string;
  };
  expiresIn: string;
}

// Check if user is authenticated
// With cookies, we check by making a request to verify endpoint
export const isAuthenticated = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_GO_URL}/auth/verify`, {
      method: "GET",
      credentials: "include", // Include cookies
    });
    return response.ok;
  } catch {
    return false;
  }
};

// Login function
export const login = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  const response = await fetch(`${API_GO_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // Include cookies
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Login failed");
  }

  const data: LoginResponse = await response.json();
  // Token is now stored in httpOnly cookie automatically
  return data;
};

// Logout function
export const logout = async (): Promise<void> => {
  try {
    await fetch(`${API_GO_URL}/auth/logout`, {
      method: "POST",
      credentials: "include", // Include cookies
    });
  } catch (error) {
    console.error("Error during logout:", error);
  }
};

export default {
  login,
  logout,
  isAuthenticated,
};

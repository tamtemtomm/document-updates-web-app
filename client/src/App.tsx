import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/LoginPage";
import Home from "./pages/HomePage";

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getMe = async () => {
      try {
        console.log("Calling /api/auth/me...");

        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          {
            method: "GET",
            credentials: "include",
          }
        );

        console.log("Response status:", response.status);
        console.log("Response OK:", response.ok);

        if (!response.ok) {
          console.log("Authentication failed");
          setAuthUser(null);
          return;
        }

        const data = await response.json();

        console.log("Auth user data:", data);

        setAuthUser(data);
      } catch (error) {
        console.error(
          "Error checking authentication:",
          error
        );

        setAuthUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    getMe();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  console.log("Current authUser:", authUser);

  return (
    <Routes>
      <Route
        path="/"
        element={
          authUser ? (
            <Home />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={
          authUser ? (
            <Navigate to="/" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
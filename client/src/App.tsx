import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/LoginPage";

import AppLayout from "./layouts/AppLayout";

import HomePage from "./pages/Home/HomePage";
import CreateDocumentPage from "./pages/CreateDocument/CreateDocumentPage";

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getMe = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          credentials: "include",
        });

        if (!response.ok) {
          setAuthUser(null);
          return;
        }

        const data = await response.json();

        setAuthUser(data);
      } catch {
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

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={authUser ? <Navigate to="/" replace /> : <Login />}
      />

      {/* Protected Routes */}
      <Route
        element={authUser ? <AppLayout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<HomePage />} />

        <Route path="create" element={<CreateDocumentPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

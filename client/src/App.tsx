import "./App.css";
import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/LoginPage";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/Home/HomePage";
import CreateDocumentPage from "./pages/CreateDocument/CreateDocumentPage";

import { getMe } from "./service/auth.service";

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const user = await getMe();

      setAuthUser(user);
      setIsLoading(false);
    };

    checkAuth();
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

        <Route path="create" element={<CreateDocumentPage/>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

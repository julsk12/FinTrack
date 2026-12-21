import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login } from "../services/authServices";

export const useLogin = () => {
  const navegate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (email, password) => {
    try {
      setLoading(true);
      setError("");

      const newLogin = await login(email, password);

      localStorage.setItem("token", newLogin.token);

      navegate("/home");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  return {
    loading,
    error,
    handleLogin,
  };
};

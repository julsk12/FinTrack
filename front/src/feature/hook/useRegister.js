import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { register } from "../services/authServices";

export const useRegister = () => {
  const navegate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


    const handleRegister = async (name, email, password) => {
      try {
        setLoading(true);
        setError("");
  
        await register(name, email, password);
  
        navegate("/login");
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    return {
      loading,
      error,
      handleRegister,
    };
};

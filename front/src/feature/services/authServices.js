import { paths } from "../../constants/path";

export const login = async (email, password) => {
  const response = await fetch(paths.auth.login, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response) {
    throw new Error(data.message || "Error al iniciar sesión");
  }

  return data;
};

export const register = async (name, email, password) => {
  const response = await fetch(paths.auth.register, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      password,
    }),
  });

  const data = await response.json();

  if (!response) {
    throw new Error(data.message || "Error al crear usuario");
  }

  return data;
};

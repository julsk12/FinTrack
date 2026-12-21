import { paths } from "../../constants/path";

export const createCat = async (name, userId) => {
  const response = await fetch(paths.auth.categorias, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      userId,
    }),
  });

  const data = await response.json();
  
  if (!response) {
    throw new Error(data.message || "Error al crear la categoria");
  }
  
  return data;
};

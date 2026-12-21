import { useState } from "react";
import { useLogin } from "../hook/useLogin";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navegate = useNavigate();
  const { loading, error, handleLogin } = useLogin();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await handleLogin(form.email, form.password);
  };

  const onClik = async (event) => {
    navegate("/register");
  };
  return (
    <form onSubmit={handleSubmit}>
      <h1>Iniciar sesión</h1>

      <div>
        <label>Email</label>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="correo@email.com"
          required
        />
      </div>

      <div>
        <label>Contraseña</label>

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Contraseña"
          required
        />
      </div>
      <div>
        <a onClick={onClik}>Registrate</a>
      </div>

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Ingresando..." : "Ingresar"}
      </button>
    </form>
  );
};

export default LoginForm;

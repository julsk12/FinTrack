import { useState } from "react";
import { useRegister } from "../hook/useRegister";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navegate = useNavigate();
  const { loading, error, handleRegister } = useRegister();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await handleRegister(form.name, form.email, form.password);
  };

  const onClik = async (event) => {
    navegate("/login");
  };
  return (
    <form onSubmit={handleSubmit}>
      <h1>Registrarse</h1>
      <div>
        <label>Nombre</label>

        <input
          type="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nombre"
          required
        />
      </div>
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
        <a onClick={onClik}>Volver al login...</a>
      </div>

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Registrando..." : "Registrar"}
      </button>
    </form>
  );
};

export default RegisterForm;

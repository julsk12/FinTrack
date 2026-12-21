const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const authRoutes = require("./routers/authRoutes");
const categoriasRoutes = require("./routers/categoryRoutes");
const gastosRoutes = require("./routers/gastosRoutes");
const ingresosRoutes = require("./routers/ingresosRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API funcionando correctamente",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/gastos", gastosRoutes);
app.use("/api/ingresos", ingresosRoutes);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("Base de datos conectada");

    await sequelize.sync();

    console.log("Modelos sincronizados");

    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error iniciando servidor:", error);
  }
};

startServer();

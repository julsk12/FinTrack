const Ingresos = require("../models/ingresos.model");

const createIngreso = async (req, res) => {
  try {
    const { monto, descripcion, userId } = req.body;

    const ingreso = await Ingresos.create({
      monto,
      descripcion,
      userId,
    });

    return res.status(200).json({
      message: "Ingreso creado con éxito",
      ingreso,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salió mal ${error}`,
    });
  }
};

const updateIngreso = async (req, res) => {
  try {
    const { ingresoId, userId } = req.params;
    const { monto, descripcion } = req.body;

    const existingIngreso = await Ingresos.findOne({
      where: { id: ingresoId, userId: userId },
    });

    if (!existingIngreso) {
      return res.status(404).json({
        message: "Ingreso no encontrado",
      });
    }

    const ingreso = await Ingresos.update(
      { monto: monto, descripcion: descripcion },
      {
        where: { id: ingresoId, userId: userId },
      },
    );
    return res.status(200).json({
      message: "Ingreso actualizado con éxito",
      ingreso,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salió mal ${error}`,
    });
  }
};

const deleteIngreso = async (req, res) => {
  try {
    const { ingresoId, userId } = req.params;

    const ingreso = await Ingresos.destroy({
      where: { id: ingresoId, userId: userId },
    });

    return res.status(200).json({
      message: "Elemento eliminado con éxito",
      ingreso,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salió mal ${error}`,
    });
  }
};

const getIngresos = async (req, res) => {
  try {
    const { userId } = req.params;

    const ingresos = await Ingresos.findAll({
      where: { userId: userId },
    });

    return res.status(200).json({
      message: "Elementos obtenidos con éxito",
      ingresos,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

module.exports = {
  createIngreso,
  updateIngreso,
  deleteIngreso,
  getIngresos,
};

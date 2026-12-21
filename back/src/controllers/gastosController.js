const Gastos = require("../models/gastos.model");

const createGasto = async (req, res) => {
  try {
    const { monto, descripcion, userId, categoriaId } = req.body;

    const gasto = await Gastos.create({
      monto,
      descripcion,
      userId,
      categoriaId,
    });

    return res.status(200).json({
      message: "Gasto creado con éxito",
      gasto,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const updateGasto = async (req, res) => {
  try {
    const { gastoId, userId } = req.params;
    const { monto, descripcion, categoriaId } = req.body;

    const existingGasto = await Gastos.findOne({
      where: { id: gastoId, userId: userId },
    });

    if (!existingGasto) {
      return res.status(404).json({
        message: "Gasto no encontrado",
      });
    }

    const gasto = await Gastos.update({
      monto: monto,
      descripcion: descripcion,
      categoriaId: categoriaId,
      where: { id: gastoId, userId: userId },
    });

    return res.status(200).json({
      message: "Gasto actualizado con éxito",
      gasto,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const deleteGasto = async (req, res) => {
  try {
    const { gastoId, userId } = req.params;

    const existingGasto = await Gastos.findOne({
      where: { id: gastoId, userId: userId },
    });

    if (!existingGasto) {
      return res.status(404).json({
        message: "Elemento no encontrado",
      });
    }

    const gasto = await Gastos.destroy({
      where: { id: gastoId, userId: userId },
    });

    return res.status(200).json({
      message: "Elemento eliminado con éxito",
      gasto,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const getGastos = async (req, res) => {
  try {
    const { userId } = req.params;

    const gastos = await Gastos.findAll({
      where: { userId: userId },
    });

    return res.status(200).json({
      message: "Elementos obtenidos con éxito",
      gastos,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

module.exports = {
  createGasto,
  updateGasto,
  deleteGasto,
  getGastos,
};

const Category = require("../models/categorias.model");

const createCategory = async (req, res) => {
  try {
    const { nombre, userId } = req.body;

    const existingCategory = await Category.findOne({
      where: { nombre, userId },
    });

    if (existingCategory) {
      return res.status(400).json({
        message: "La categoría ya existe",
      });
    }

    const category = await Category.create({
      nombre,
      userId,
    });

    return res.status(200).json({
      message: "Categoría creada con éxito",
      category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { categoryId, userId } = req.params;
    const { nombre } = req.body;

    const existingCategory = await Category.findOne({
      where: { id: categoryId, userId: userId },
    });

    if (!existingCategory) {
      return res.status(404).json({
        message: "Categoría no encontrada",
      });
    }

    const category = await Category.update(
      { name: nombre },
      {
        where: { id: categoryId, userId: userId },
      },
    );

    return res.status(200).json({
      message: "Categoría actualizada con éxito",
      category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const { categoryId, userId } = req.params;

    const existingCategory = await Category.findOne({
      where: { id: categoryId, userId: userId },
    });

    if (!existingCategory) {
      return res.status(404).json({
        message: "Categoría no encontrada",
      });
    }

    const category = await Category.destroy({
      where: { id: categoryId, userId: userId },
    });

    return res.status(200).json({
      message: "Categoría eliminada con éxito",
      category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const { userId } = req.params;

    const categories = await Category.findAll({
      where: { userId: userId },
    });

    return res.status(200).json({
      message: "Categorías obtenidas con éxito",
      categories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

module.exports = {
  createCategory,
  updateCategory,
  deleteCategory,
  getCategories,
};
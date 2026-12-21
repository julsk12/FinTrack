const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const register = async (req, res) => {
  try {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Nombre, email, contraseña son obligatorios",
      });
    }

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "El email ya existe",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(200).json({
      message: "Usuario creado con éxito",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: `Algo salio mal ${error}`,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email, contraseña son obligatorios",
      });
    }
    const existingUser = await User.findOne({
      where: { email },
    });

    if (!existingUser) {
      return res.status(400).json({
        message: "El email no se encuentra registrado",
      });
    }

    const validPassword = await bcrypt.compare(password, User.password);

    if (!validPassword) {
      return res.status(400).json({
        message: "Contraseña invalida",
      });
    }
    const token = jwt.sign(
      {
        id: existingUser.id,
        email: existingUser.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h",
      },
    );
    return res.json({
      message: "login correcto",
      token,
    });
  } catch (error) {
    return res.status(500).json({
        message: "Error interno del servidor",
      });
  }
};

module.exports = { register, login };

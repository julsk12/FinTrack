const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authorization = req.header.authorization;

  if (!authorization) {
    return res.status(401).json({
      message: "Token sin autorizacion",
    });
  }

  const parts = authorization.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({
      message: "Formato de token inválido",
    });
  }

  const token = parts[1];

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Formato de token inválido",
    });
  }
};

module.exports = authMiddleware;

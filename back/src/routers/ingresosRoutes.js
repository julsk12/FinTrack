const express = require("express");

const {
  createIngreso,
  getIngresos,
  updateIngreso,
  deleteIngreso,
} = require("../controllers/ingresosController");

const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createIngreso);
router.get("/", authMiddleware, getIngresos);
router.put("/:ingresoId", authMiddleware, updateIngreso);
router.delete("/:ingresoId", authMiddleware, deleteIngreso);

module.exports = router;

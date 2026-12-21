const express = require("express");

const {
  createGasto,
  getGastos,
  updateGasto,
  deleteGasto,
} = require("../controllers/gastosController");

const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createGasto);
router.get("/", authMiddleware, getGastos);
router.put("/:gastoId", authMiddleware, updateGasto);
router.delete("/:gastoId", authMiddleware, deleteGasto);

module.exports = router;



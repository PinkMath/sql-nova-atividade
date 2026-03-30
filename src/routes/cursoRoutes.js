// Importar o Express para criar o router
const express = require("express");
const router = express.Router();

// Importar as funções do Controller
const ProdutoController = require("../controllers/cursosontrollers");

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /cursos - Listar todos os cursos
router.get("/", ProdutoController.listarTodos);

// GET /cursos/categoria/:categoria - Buscar por categoria
router.get("/categoria/:categoria", ProdutoController.buscarPorCategoria);

// GET /cursos/:id - Buscar produto específico por ID
router.get("/:id", ProdutoController.buscarPorId);

// POST /cursos - Criar novo produto
router.post("/", ProdutoController.criar);

// PUT /cursos/:id - Atualizar produto completo
router.put("/:id", ProdutoController.atualizar);

// DELETE /cursos/:id - Deletar produto
router.delete("/:id", ProdutoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

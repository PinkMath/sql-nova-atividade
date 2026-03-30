// Importar o Express para criar o router
const express = require("express");
const router = express.Router();

// Importar as funções do Controller
const ProdutoController = require("../controllers/turmaControllers");

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /turmas - Listar todos os turmas
router.get("/", ProdutoController.listarTodos);

// GET /turmas/categoria/:categoria - Buscar por categoria
router.get("/categoria/:categoria", ProdutoController.buscarPorCategoria);

// GET /turmas/:id - Buscar produto específico por ID
router.get("/:id", ProdutoController.buscarPorId);

// POST /turmas - Criar novo produto
router.post("/", ProdutoController.criar);

// PUT /turmas/:id - Atualizar produto completo
router.put("/:id", ProdutoController.atualizar);

// DELETE /turmas/:id - Deletar produto
router.delete("/:id", ProdutoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

// Importar o Express para criar o router
const express = require("express");
const router = express.Router();

// Importar as funções do Controller
const ProdutoController = require("../controllers/alunoControllers");

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /alunos - Listar todos os alunos
router.get("/", ProdutoController.listarTodos);

// GET /alunos/categoria/:categoria - Buscar por categoria
router.get("/categoria/:categoria", ProdutoController.buscarPorCategoria);

// GET /alunos/:id - Buscar produto específico por ID
router.get("/:id", ProdutoController.buscarPorId);

// POST /alunos - Criar novo produto
router.post("/", ProdutoController.criar);

// PUT /alunos/:id - Atualizar produto completo
router.put("/:id", ProdutoController.atualizar);

// DELETE /alunos/:id - Deletar produto
router.delete("/:id", ProdutoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

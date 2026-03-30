// Importar as funções do Model
const cursoModel = require("../models/cursoModels");

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /cursos
// DESCRIÇÃO: Lista todos os cursos do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const cursos = await cursoModel.listarTodos();
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar cursos",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /cursos/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const curso = await cursoModel.buscarPorId(id);

    if (curso) {
      res.status(200).json(curso);
    } else {
      res.status(404).json({
        mensagem: `curso ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar curso",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /cursos
// ============================================================
async function criar(req, res) {
  try {
    const { nomeC, dtaber } = req.body;

    // Validações
    if (!nomeC || !dtaber) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const novocurso = await cursoModel.criar({
      nomeC,
      dtaber,
    });

    res.status(201).json(novocurso);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar curso",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /cursos/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomeC, dtaber } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    if (!nomeC || !dtaber) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const cursoAtualizado = await cursoModel.atualizar(id, {
      nomeC,
      dtaber,
    });

    if (cursoAtualizado) {
      res.status(200).json(cursoAtualizado);
    } else {
      res.status(404).json({
        mensagem: `curso ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar curso",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /cursos/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = await cursoModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `curso ${id} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `curso ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar curso",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorCategoria (ASSÍNCRONA)
// ROTA: GET /cursos/categoria/:categoria
// ============================================================
async function buscarPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    const cursos = await cursoModel.buscarPorCategoria(categoria);
    res.status(200).json(cursos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar cursos por categoria",
      erro: erro.message,
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
  buscarPorCategoria,
};

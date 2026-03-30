// Importar as funções do Model
const turmaModel = require("../models/turmaModels");

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /turmas
// DESCRIÇÃO: Lista todos os turmas do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const turmas = await turmaModel.listarTodos();
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar turmas",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /turmas/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const turma = await turmaModel.buscarPorId(id);

    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({
        mensagem: `turma ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar turma",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /turmas
// ============================================================
async function criar(req, res) {
  try {
    const { nomeT, qtdalu, cursoID, cursoId, cursoid } = req.body;
    const cursoIDValue = cursoID ?? cursoId ?? cursoid;

    // Validações
    if (!nomeT || !qtdalu) {
      return res.status(400).json({
        mensagem: "Os campos nomeT e qtdalu são obrigatórios",
      });
    }

    const novoturma = await turmaModel.criar({
      nomeT,
      qtdalu,
      cursoID: cursoIDValue,
    });

    res.status(201).json(novoturma);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar turma",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /turmas/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomeT, qtdalu, cursoID, cursoId, cursoid } = req.body;
    const cursoIDValue = cursoID ?? cursoId ?? cursoid;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const turmaExistente = await turmaModel.buscarPorId(id);
    if (!turmaExistente) {
      return res.status(404).json({
        mensagem: `turma ${id} não encontrado`,
      });
    }

    if (!nomeT && !qtdalu && cursoIDValue === undefined) {
      return res.status(400).json({
        mensagem: "Envie pelo menos um campo para atualizar",
      });
    }

    const turmaAtualizado = await turmaModel.atualizar(id, {
      nomeT: nomeT ?? turmaExistente.nomeT,
      qtdalu: qtdalu ?? turmaExistente.qtdalu,
      cursoID: cursoIDValue ?? turmaExistente.cursoID ?? turmaExistente.cursoid,
    });

    res.status(200).json(turmaAtualizado);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar turma",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /turmas/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = await turmaModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `turma ${id} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `turma ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar turma",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorCategoria (ASSÍNCRONA)
// ROTA: GET /turmas/categoria/:categoria
// ============================================================
async function buscarPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    const turmas = await turmaModel.buscarPorCategoria(categoria);
    res.status(200).json(turmas);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar turmas por categoria",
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

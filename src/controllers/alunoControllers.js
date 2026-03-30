// Importar as funções do Model
const alunoModel = require("../models/alunoModels");

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /alunos
// DESCRIÇÃO: Lista todos os alunos do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const alunos = await alunoModel.listarTodos();
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar alunos",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorId (ASSÍNCRONA)
// ROTA: GET /alunos/:id
// ============================================================
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const aluno = await alunoModel.buscarPorId(id);

    if (aluno) {
      res.status(200).json(aluno);
    } else {
      res.status(404).json({
        mensagem: `aluno ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar aluno",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /alunos
// ============================================================
async function criar(req, res) {
  try {
    const { nome, email, tel, turmaID, turmaId, turmaid } = req.body;
    const turmaIDValue = turmaID ?? turmaId ?? turmaid;

    // Validações
    if (!nome || !email || !tel) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const novoaluno = await alunoModel.criar({
      nome,
      email,
      tel,
      turmaID: turmaIDValue,
    });

    res.status(201).json(novoaluno);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar aluno",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /alunos/:id
// ============================================================
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nome, email, tel, turmaID, turmaId, turmaid } = req.body;
    const turmaIDValue = turmaID ?? turmaId ?? turmaid;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const alunoExistente = await alunoModel.buscarPorId(id);
    if (!alunoExistente) {
      return res.status(404).json({
        mensagem: `aluno ${id} não encontrado`,
      });
    }

    if (!nome && !email && !tel && turmaIDValue === undefined) {
      return res.status(400).json({
        mensagem: "Envie pelo menos um campo para atualizar",
      });
    }

    const alunoAtualizado = await alunoModel.atualizar(id, {
      nome: nome ?? alunoExistente.nome,
      email: email ?? alunoExistente.email,
      tel: tel ?? alunoExistente.tel,
      turmaID: turmaIDValue ?? alunoExistente.turmaID ?? alunoExistente.turmaid,
    });

    res.status(200).json(alunoAtualizado);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar aluno",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /alunos/:id
// ============================================================
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = await alunoModel.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `aluno ${id} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `aluno ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar aluno",
      erro: erro.message,
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPorCategoria (ASSÍNCRONA)
// ROTA: GET /alunos/categoria/:categoria
// ============================================================
async function buscarPorCategoria(req, res) {
  try {
    const { categoria } = req.params;
    const alunos = await alunoModel.buscarPorCategoria(categoria);
    res.status(200).json(alunos);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar alunos por categoria",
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

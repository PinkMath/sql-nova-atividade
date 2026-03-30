// Importar o pool de conexões do PostgreSQL
const pool = require("../config/database");

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os alunos do banco
// RETORNO: Promise com array de alunos
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query("SELECT * FROM aluno ORDER BY id");

  // Os dados ficam em result.rows
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um aluno específico
// PARÂMETRO: id (número)
// RETORNO: Promise com o aluno ou undefined
// ============================================================
async function buscarPorId(id) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    "SELECT * FROM aluno WHERE id = $1",
    [id], // O array com os valores dos placeholders
  );

  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo aluno no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o aluno criado (incluindo o ID)
// ============================================================
async function criar(dados) {
  const { nome, email, tel, turmaID } = dados;

  // RETURNING * é um recurso do PostgreSQL que retorna
  // o registro inserido automaticamente!
  const sql = `
    INSERT INTO aluno (nome, email, tel, turmaID)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  // Executar a query com os valores
  const result = await pool.query(sql, [nome, email, tel, turmaID]);

  // O aluno inserido com o ID gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um aluno
// PARÂMETROS: id, dados
// RETORNO: Promise com aluno atualizado ou null
// ============================================================
async function atualizar(id, dados) {
  const { nome, email, tel, turmaID } = dados;

  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE aluno
    SET nome = $1, email = $2, tel = $3, turmaID = $4
    WHERE id = $5
    RETURNING *
  `;

  const result = await pool.query(sql, [nome, email, tel, turmaID, id]);

  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um aluno do banco
// PARÂMETRO: id (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(id) {
  const result = await pool.query("DELETE FROM aluno WHERE id = $1", [id]);

  // rowCount indica quantas linhas foram afetadas
  // Se for > 0, significa que deletou algo
  return result.rowCount > 0;
}

// ============================================================
// FUNÇÃO: buscarPorCategoria
// DESCRIÇÃO: Filtra alunos por categoria
// PARÂMETRO: categoria (string)
// RETORNO: Promise com array de alunos
// ============================================================
async function buscarPorCategoria(categoria) {
  // ILIKE é o LIKE case-insensitive do PostgreSQL
  // (no SQLite usávamos LIKE normal)
  const sql = "SELECT * FROM aluno WHERE categoria ILIKE $1";

  const result = await pool.query(
    sql,
    [`%${categoria}%`], // % = wildcard (qualquer texto)
  );

  return result.rows;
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

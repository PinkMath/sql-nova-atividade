// Importar o pool de conexões do PostgreSQL
const pool = require("../config/database");

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os turmas do banco
// RETORNO: Promise com array de turmas
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query("SELECT * FROM turma ORDER BY id");

  // Os dados ficam em result.rows
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um turma específico
// PARÂMETRO: id (número)
// RETORNO: Promise com o turma ou undefined
// ============================================================
async function buscarPorId(id) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    "SELECT * FROM turma WHERE id = $1",
    [id], // O array com os valores dos placeholders
  );

  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo turma no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o turma criado (incluindo o ID)
// ============================================================
async function criar(dados) {
  const { nomeT, qtdalu, cursoID } = dados;

  // RETURNING * é um recurso do PostgreSQL que retorna
  // o registro inserido automaticamente!
  const sql = `
    INSERT INTO turma (nomeT, qtdalu, cursoID)
    VALUES ($1, $2, $3)
    RETURNING *
  `;

  // Executar a query com os valores
  const result = await pool.query(sql, [nomeT, qtdalu, cursoID]);

  // O turma inserido com o ID gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um turma
// PARÂMETROS: id, dados
// RETORNO: Promise com turma atualizado ou null
// ============================================================
async function atualizar(id, dados) {
  const { nomeT, qtdalu, cursoID } = dados;

  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE turma
    SET nomeT = $1, qtdalu = $2, cursoID = $3
    WHERE id = $4
    RETURNING *
  `;

  const result = await pool.query(sql, [nomeT, qtdalu, cursoID, id]);

  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um turma do banco
// PARÂMETRO: id (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(id) {
  const result = await pool.query("DELETE FROM turma WHERE id = $1", [id]);

  // rowCount indica quantas linhas foram afetadas
  // Se for > 0, significa que deletou algo
  return result.rowCount > 0;
}

// ============================================================
// FUNÇÃO: buscarPorCategoria
// DESCRIÇÃO: Filtra turmas por categoria
// PARÂMETRO: categoria (string)
// RETORNO: Promise com array de turmas
// ============================================================
async function buscarPorCategoria(categoria) {
  // ILIKE é o LIKE case-insensitive do PostgreSQL
  // (no SQLite usávamos LIKE normal)
  const sql = "SELECT * FROM turma WHERE categoria ILIKE $1";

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

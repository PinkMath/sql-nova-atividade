// Importar o pool de conexões do PostgreSQL
const pool = require("../config/database");

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os cursos do banco
// RETORNO: Promise com array de cursos
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query("SELECT * FROM curso ORDER BY id");

  // Os dados ficam em result.rows
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um curso específico
// PARÂMETRO: id (número)
// RETORNO: Promise com o curso ou undefined
// ============================================================
async function buscarPorId(id) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    "SELECT * FROM curso WHERE id = $1",
    [id], // O array com os valores dos placeholders
  );

  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo curso no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o curso criado (incluindo o ID)
// ============================================================
async function criar(dados) {
  const { nomeC, dtaber } = dados;

  // RETURNING * é um recurso do PostgreSQL que retorna
  // o registro inserido automaticamente!
  const sql = `
    INSERT INTO curso (nomeC, dtaber)
    VALUES ($1, $2)
    RETURNING *
  `;

  // Executar a query com os valores
  const result = await pool.query(sql, [nomeC, dtaber]);

  // O curso inserido com o ID gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um curso
// PARÂMETROS: id, dados
// RETORNO: Promise com curso atualizado ou null
// ============================================================
async function atualizar(id, dados) {
  const { nomeC, dtaber } = dados;

  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE curso
    SET nomeC = $1, dtaber = $2
    WHERE id = $3
    RETURNING *
  `;

  const result = await pool.query(sql, [nomeC, dtaber, id]);

  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um curso do banco
// PARÂMETRO: id (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(id) {
  const result = await pool.query("DELETE FROM curso WHERE id = $1", [id]);

  // rowCount indica quantas linhas foram afetadas
  // Se for > 0, significa que deletou algo
  return result.rowCount > 0;
}

// ============================================================
// FUNÇÃO: buscarPorCategoria
// DESCRIÇÃO: Filtra cursos por categoria
// PARÂMETRO: categoria (string)
// RETORNO: Promise com array de cursos
// ============================================================
async function buscarPorCategoria(categoria) {
  // ILIKE é o LIKE case-insensitive do PostgreSQL
  // (no SQLite usávamos LIKE normal)
  const sql = "SELECT * FROM curso WHERE categoria ILIKE $1";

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

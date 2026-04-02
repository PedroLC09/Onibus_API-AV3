const pool = require('../config/db');


// Função para criar um novo usuário
const create = async (data) => {
    const { nome_usuario, linha_favorita} = data;
    const sql = 'INSERT INTO usuario (nome_usuario, linha_favorita) VALUES (?, ?)';
    const values = [data.nome_usuario, data.linha_favorita];

    const [result] = await pool.query(sql, values);
    return { id_usuario: result.insertId, ...data };
};

// Função para buscar todos os usuários
const findAll = async () => {
    const [rows] = await pool.execute('SELECT * FROM usuario');
    return rows;
}

// Função para buscar um usuário pelo ID
const findById = async (id) => {
    const [rows] = await pool.execute('SELECT id_usuario, nome_usuario, linha_favorita FROM usuario WHERE id_usuario = ?', [id]);
    return rows[0];
}

// Função para editar um usuário pelo ID
const update = async (id, data) => {
    const { nome_usuario, linha_favorita } = data;
    const sql = 'UPDATE usuario SET nome_usuario = ?, linha_favorita = ? WHERE id_usuario = ?';

    await pool.execute(sql, [nome_usuario, linha_favorita, id]);
    return { id_usuario: id, ...data };
}
// Função para deletar um usuário pelo ID
const remove = async (id) => {
    const [result] = await pool.execute('DELETE FROM usuario WHERE id_usuario = ?', [id]);
    return result.affectedRows;
};

// Exporta as funções
module.exports = {
    create, 
    findAll,
    findById,
    update,
    remove,
};


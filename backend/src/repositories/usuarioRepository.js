import { db } from '../config/database.js'

class UsuariosRepository {
  constructor(db) {
    this.db = db
  }

  async buscarPorId(id) {
    return await this.db('usuarios').where('id', id).first()
  }

  async listUsarios(page, limit, offset) {
    const usuarios = await this.db('usuarios')
      .select('id', 'nome')
      .orderBy('id', 'asc')
      .limit(limit)
      .offset(offset)

    return { page, limit, offset, usuarios }
  }

  async listUsuariosById(usuariosId) {
    return await this.db('usuarios').select('*').where('id', usuariosId).first()
  }
  async updateUsuarios(id, updates) {
    return await this.db('usuarios').where('id', id).update(updates)
  }
  async deleteUsuarios(id) {
    console.log('repository')
    return await this.db('usuarios').where('id', id).del()
  }

  async buscarSenha(usuarioId) {
    return await this.db('usuarios')
      .select('senha')
      .where('id', usuarioId)
      .first()
  }

  async updateSenha(usuarioId, senhaHash) {
    return await this.db('usuarios')
      .where('id', usuarioId)
      .update('senha', senhaHash)
  }
}
const usuariosRepository = new UsuariosRepository(db)
export { usuariosRepository }

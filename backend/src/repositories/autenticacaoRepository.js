import { db } from '../config/database.js'

class AutenticacaoRepository {
  constructor(db) {
    this.db = db
  }
  async insertUsuarios(usuario) {
    delete usuario.confirmacaoSenha
    return await this.db('usuarios').insert(usuario)
  }

  async buscarPorEmail(email) {
    return this.db('usuarios').where({ email }).first()
  }
}
const autenticacaoRepository = new AutenticacaoRepository(db)
export { autenticacaoRepository }

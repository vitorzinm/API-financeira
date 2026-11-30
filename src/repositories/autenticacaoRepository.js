import { db } from '../config/database.js'

class AutenticacaoRepository {
  constructor(db) {
    this.db = db
  }
  async insertUsuarios(usuario) {
    delete usuario.confirmacaoSenha
    return await this.db('usuarios').insert(usuario)
  }
}

const autenticacaoRepository = new AutenticacaoRepository()
export { autenticacaoRepository }

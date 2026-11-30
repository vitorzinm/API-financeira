import { autenticacaoRepository } from '../repositories/autenticacaoRepository.js'

class AutenticacaoService {
  async cadastroUsuarios(usuario) {
    this.validarDados(usuario)
    if (usuario.senha !== usuario.confirmacaoSenha)
      throw new AppError('As senhas estão direntes.', 404)

    return await autenticacaoRepository.insertUsuarios(usuario)
  }
}

const autenticacaoService = new AutenticacaoService()
export { autenticacaoService }

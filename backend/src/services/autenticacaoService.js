import bcrypt from 'bcryptjs'
import { autenticacaoRepository } from '../repositories/autenticacaoRepository.js'
import { gerarToken } from './tokenService.js'
import AppError from '../errors/AppError.js'

class AutenticacaoService {
  async cadastroUsuarios(usuario) {
    const { nome, cpf, email, senha, confirmacaoSenha } = usuario

    if (
      ![nome, cpf, email, senha, confirmacaoSenha].every(
        valor => typeof valor === 'string' && valor.trim().length > 0,
      )
    ) {
      throw new AppError(
        'Nome, CPF, e-mail, senha e confirmação são obrigatórios.',
        400,
      )
    }

    if (senha !== confirmacaoSenha) {
      throw new AppError('As senhas estão diferentes.', 400)
    }

    if (Buffer.byteLength(senha, 'utf8') > 72) {
      throw new AppError('A senha deve ter no máximo 72 bytes.', 400)
    }

    const senhaHash = await bcrypt.hash(senha, 12)

    try {
      return await autenticacaoRepository.insertUsuarios({
        nome: nome.trim(),
        cpf: cpf.trim(),
        email: email.trim(),
        senha: senhaHash,
      })
    } catch (erro) {
      if (erro.code === 'ER_DUP_ENTRY') {
        throw new AppError('Já existe um cadastro com esses dados.', 409)
      }

      throw erro
    }
  }

  async login({ email, senha }) {
    if (
      typeof email !== 'string' ||
      !email.trim() ||
      typeof senha !== 'string' ||
      !senha
    ) {
      throw new AppError('E-mail e senha são obrigatórios.', 400)
    }

    if (Buffer.byteLength(senha, 'utf8') > 72) {
      throw new AppError('E-mail ou senha inválidos.', 401)
    }

    const usuario = await autenticacaoRepository.buscarPorEmail(email.trim())

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
      throw new AppError('E-mail ou senha inválidos.', 401)
    }

    return gerarToken(usuario.id)
  }
}

const autenticacaoService = new AutenticacaoService()
export { autenticacaoService }

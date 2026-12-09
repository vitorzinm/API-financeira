import AppError from '../errors/AppError.js'
import { usuariosRepository } from '../repositories/usuarioRepository.js'
import { autenticacaoRepository } from '../repositories/autenticacaoRepository.js'
import bcrypt from 'bcryptjs'

export async function erroGravacaoUsuario(erro, email, usuarioId) {
  if (erro.code !== 'ER_DUP_ENTRY') return erro

  if (email) {
    const titular = await autenticacaoRepository.buscarPorEmail(email)
    if (titular && Number(titular.id) !== usuarioId) {
      return new AppError('Este e-mail já está em uso.', 409)
    }
  }

  return new AppError('Já existe um cadastro com esses dados.', 409)
}

class UsuariosService {
  validarId(id) {
    const numero = Number(id)

    if (!Number.isSafeInteger(numero) || numero <= 0)
      throw new AppError('Informe um ID válido.', 400)

    return numero
  }

  validarDados(dados) {
    if (
      !dados ||
      typeof dados !== 'object' ||
      Array.isArray(dados) ||
      Object.keys(dados).length === 0
    )
      throw new AppError('É necessário fornecer dados válidos.', 400)

    if (Object.hasOwn(dados, 'id'))
      throw new AppError('Não envie o ID no corpo da requisição.', 400)
  }

  async listarUsuarios(page) {
    const limit = 10
    let offset = (page - 1) * limit
    return await usuariosRepository.listUsarios(page, limit, offset)
  }

  async getUsuariosById(usuariosId) {
    return await usuariosRepository.listUsuariosById(usuariosId)
  }

  async atualizarUsuarios(id, updates) {
    const usuarioId = this.validarId(id)
    this.validarDados(updates)

    const usuario = await usuariosRepository.buscarPorId(usuarioId)

    if (!usuario) throw new AppError('Usuário não encontrado.', 404)

    if (typeof updates.email === 'string') updates.email = updates.email.trim()

    try {
      return await usuariosRepository.updateUsuarios(usuarioId, updates)
    } catch (erro) {
      throw await erroGravacaoUsuario(erro, updates.email, usuarioId)
    }
  }

  async atualizarSenha(usuarioId, { senhaAtual, confirmacaoSenha, novaSenha }) {
    if (
      ![senhaAtual, confirmacaoSenha, novaSenha].every(
        valor => typeof valor === 'string' && valor.trim().length > 0,
      )
    ) {
      throw new AppError('Preencha todos os campos de senha.', 400)
    }

    if (novaSenha !== confirmacaoSenha) {
      throw new AppError('A nova senha e a confirmação estão diferentes.', 400)
    }

    if (
      Buffer.byteLength(senhaAtual, 'utf8') > 72 ||
      Buffer.byteLength(novaSenha, 'utf8') > 72
    ) {
      throw new AppError('A senha deve ter no máximo 72 bytes.', 400)
    }

    const usuario = await usuariosRepository.buscarSenha(usuarioId)

    if (!usuario) {
      throw new AppError('Usuário não encontrado.', 404)
    }

    const senhaCorreta = await bcrypt.compare(senhaAtual, usuario.senha)

    if (!senhaCorreta) {
      throw new AppError('Senha atual incorreta.', 400)
    }

    const senhaHash = await bcrypt.hash(novaSenha, 12)

    await usuariosRepository.updateSenha(usuarioId, senhaHash)

    return { message: 'Senha atualizada com sucesso.' }
  }

  async deletarUsuarios(id) {
    const usuarioId = this.validarId(id)

    const quantidadeExcluida =
      await usuariosRepository.deleteUsuarios(usuarioId)

    if (quantidadeExcluida === 0)
      throw new AppError('Usuário não encontrado.', 404)

    return quantidadeExcluida
  }
}

const usuariosService = new UsuariosService()
export { usuariosService }

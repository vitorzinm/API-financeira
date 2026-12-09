import { usuariosService } from '../services/usuarioSevices.js'

class UsuariosController {
  async index(req, res) {
    const page = req.query.page || 1
    const resultado = await usuariosService.listarUsuarios(page)
    return res.status(200).json(resultado)
  }

  async show(req, res) {
    const usuarioId = await usuariosService.getUsuariosById(req.usuarioId)

    return res.status(201).json({ usuarioId })
  }

  async update(req, res) {
    console.log('Controller acessado:', req.params)
    const id = req.usuarioId
    const { nome, cpf, email } = req.body ?? {}

    const usuarios = await usuariosService.atualizarUsuarios(id, {
      nome,
      cpf,
      email,
    })

    return res.status(200).json({ usuarios })
  }
  async updateSenha(req, res) {
    const usuarioId = req.usuarioId
    const { senhaAtual, confirmacaoSenha, novaSenha } = req.body ?? {}

    const usuarios = await usuariosService.atualizarSenha(usuarioId, {
      senhaAtual,
      confirmacaoSenha,
      novaSenha,
    })
    return res.status(200).json({ usuarios })
  }
  async delete(req, res) {
    const id = req.usuarioId

    const usuarios = await usuariosService.deletarUsuarios(id)

    return res.status(200).json({ usuarios })
  }
}
const usuariosController = new UsuariosController(usuariosService)
export { usuariosController }

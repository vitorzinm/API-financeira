import { autenticacaoService } from '../services/autenticacaoService.js'

class AutenticacaoController {
  async store(req, res) {
    const { nome, cpf, email, senha, confirmacaoSenha } = req.body ?? {}

    const usuario = await autenticacaoService.cadastroUsuarios({
      nome,
      cpf,
      email,
      senha,
      confirmacaoSenha,
    })

    return res.status(201).json({ usuario })
  }
}

const autenticacaoController = new AutenticacaoController()
export { autenticacaoController }

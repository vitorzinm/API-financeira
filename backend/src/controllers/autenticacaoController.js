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
  async login(req, res) {
    const { email, senha } = req.body ?? {}

    const token = await autenticacaoService.login({ email, senha })
    return res.json({ token })
  }
}

const autenticacaoController = new AutenticacaoController()
export { autenticacaoController }

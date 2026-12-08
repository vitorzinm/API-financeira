import { movimentacoesService } from '../services/movimentacaoService.js'

class MovimentacoesController {
  async store(req, res, next) {
    try {
      const movimentacao = await movimentacoesService.cadastroMovimentacao(
        req.usuarioId,
        req.body,
      )

      return res.status(201).json({ movimentacao })
    } catch (err) {
      return next(err)
    }
  }

  async showByMovimentacaoId(req, res) {
    const { id } = req.params

    const movimentacaoId = await movimentacoesService.getMovimentacaoById(id)
    return res.status(200).json({ movimentacaoId })
  }

  async showByUserId(req, res) {
    const { usuario_id } = req.params
    const movimentacoes = await movimentacoesService.getUser(usuario_id)
    return res.status(200).json(movimentacoes)
  }

  async index(req, res) {
    const page = req.query.page || 1

    const movimentacoes = await movimentacoesService.getAllMovimentacoes(
      req.usuarioId,
      page,
    )
    return res.status(200).json({ movimentacoes })
  }
  async pesquisa(req, res) {
    const {
      descricao,
      valorMin,
      valorMax,
      receita,
      efetivada,
      dataInicio,
      dataFim,
    } = req.query ?? {}

    const movimentacoes = await movimentacoesService.pesquisaMovimentacao(
      req.usuarioId,
      descricao,
      valorMin,
      valorMax,
      receita,
      efetivada,
      dataInicio,
      dataFim,
    )
    return res.status(200).json({ movimentacoes })
  }

  async movimentacoesDeEntrada(req, res) {
    const movimentacoesDeEntrada =
      await movimentacoesService.movimentacoesDeEntrada(req.usuarioId)
    return res.status(200).json({ movimentacoesDeEntrada })
  }

  async movimentacoesDeSaida(req, res) {
    const movimentacoesDeSaida =
      await movimentacoesService.movimentacoesDeSaida(req.usuarioId)
    return res.status(200).json({ movimentacoesDeSaida })
  }

  async extrato(req, res) {
    const { dataInicio, dataFim } = req.query ?? {}

    const extrato = await movimentacoesService.getExtrato(
      req.usuarioId,
      dataInicio,
      dataFim,
    )

    return res.status(200).json({ extrato })
  }

  async extratoPendente(req, res) {
    const { dataInicio, dataFim } = req.query ?? {}

    const extratoPendente = await movimentacoesService.getExtratoPendente(
      req.usuarioId,
      dataInicio,
      dataFim,
    )
    return res.status(200).json({ extratoPendente })
  }

  async update(req, res, next) {
    try {
      const movimentacaoId = await movimentacoesService.atualizarMovimentacao(
        req.params.id,
        req.usuarioId,
        req.body,
      )

      return res.status(200).json({ movimentacaoId })
    } catch (err) {
      return next(err)
    }
  }

  async destroy(req, res) {
    const movimentacaoId = await movimentacoesService.deletarMovimentacao(
      req.params.id,
      req.usuarioId,
    )
    return res.status(200).json({ movimentacaoId })
  }
}

const movimentacoesController = new MovimentacoesController()
export { movimentacoesController }

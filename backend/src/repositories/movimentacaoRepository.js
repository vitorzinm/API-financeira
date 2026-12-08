import { db } from '../config/database.js'

class MovimentacoesRepository {
  constructor(db) {
    this.db = db
  }

  async insertMovimentacao(movimentacao) {
    return await this.db('movimentacoes').insert(movimentacao)
  }

  async findMovimentacaoById(movimentacaoId) {
    return await this.db('movimentacoes')
      .select('*')
      .where('id', movimentacaoId)
      .first()
  }

  async listMovimentacoes(usuarioId, page, limit, offset) {
    const movimentacoes = await this.db('movimentacoes')
      .where('usuario_id', usuarioId)
      .orderBy('id', 'desc')
      .limit(limit)
      .offset(offset)

    return { page, limit, offset, movimentacoes }
  }

  async listMovimentacaoesOfUser(movimentacoes) {
    return await this.db('movimentacoes')
      .select('*')
      .where('usuario_id', movimentacoes)
  }

  async listMovimentacoesDeEntrada(usuarioId) {
    return await this.db('movimentacoes')
      .where('usuario_id', usuarioId)
      .where('receita', true)
      .select('*')
  }

  async listMovimentacoesDeSaida(usuarioId) {
    return await this.db('movimentacoes')
      .where('usuario_id', usuarioId)
      .where('receita', false)
      .select('*')
  }

  async listExtrato(usuarioId, dataInicio, dataFim) {
    return await this.db('movimentacoes')
      .where('usuario_id', usuarioId)
      .whereBetween('data', [dataInicio, dataFim])
  }

  async listExtratoPendente(usuarioId, dataInicio, dataFim) {
    return this.db('movimentacoes')
      .where('efetivado', false)
      .andWhere('usuario_id', usuarioId)
      .whereBetween('data', [dataInicio, dataFim])
      .select('receita', 'valor')
  }

  async updateMovimentacaoById(movimentacaoId, usuarioId, updates) {
    return await this.db('movimentacoes')
      .where('id', movimentacaoId)
      .where('usuario_id', usuarioId)
      .update(updates)
  }

  async deleteMovimentacaoById(movimentacaoId, usuarioId) {
    return await this.db('movimentacoes')
      .where('id', movimentacaoId)
      .where('usuario_id', usuarioId)
      .del()
  }
  async pesquisaMovimentacao(
    usuarioId,
    descricao,
    valorMin,
    valorMax,
    receita,
    efetivada,
    dataInicio,
    dataFim,
  ) {
    const query = this.db('movimentacoes').where('usuario_id', usuarioId)

    if (descricao !== undefined) {
      query.where('descricao', 'like', `%${descricao}%`)
    }

    if (valorMin !== undefined && valorMax !== undefined) {
      query.whereBetween('valor', [Number(valorMin), Number(valorMax)])
    }

    if (receita !== undefined) {
      query.where('receita', receita === 'true')
    }

    if (efetivada !== undefined) {
      query.where('efetivado', efetivada === 'true')
    }

    if (dataInicio && dataFim) {
      query.whereBetween('data', [dataInicio, dataFim])
    }

    return await query.select('*')
  }
}
const movimentacoesRepository = new MovimentacoesRepository(db)
export { movimentacoesRepository }

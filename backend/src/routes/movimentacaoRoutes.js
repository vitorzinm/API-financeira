import express from 'express'
const router = express.Router()

import { movimentacoesController as controller } from '../controllers/movimentacaoController.js'
import { exigirToken } from '../middlewares/exigirToken.js'

router.post('/', exigirToken, controller.store)
router.get('/', exigirToken, controller.index)

router.get(
  '/movimentacoesDeEntrada',
  exigirToken,
  controller.movimentacoesDeEntrada,
)

router.get('/pesquisa', exigirToken, controller.pesquisa)

router.get(
  '/movimentacoesDeSaida',
  exigirToken,
  controller.movimentacoesDeSaida,
)
router.get('/extrato', exigirToken, controller.extrato)
router.get('/extratoPendente', exigirToken, controller.extratoPendente)
router.get('/:id', exigirToken, controller.showByMovimentacaoId)
router.put('/:id', exigirToken, controller.update)
router.delete('/:id', exigirToken, controller.destroy)

export { router as movimentacaoRoutes }

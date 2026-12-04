import express from 'express'
const router = express.Router()

import { movimentacoesController as controller } from '../controllers/movimentacaoController.js'
import { exigirToken } from '../middlewares/exigirToken.js'

router.post('/', exigirToken, controller.store)
router.get('/', exigirToken, controller.index)

router.get(
  '/movimentacoesDeEntrada/:usuario_id',
  exigirToken,
  controller.movimentacoesDeEntrada,
)

router.get(
  '/movimentacoesDeSaida/:usuario_id',
  exigirToken,
  controller.movimentacoesDeSaida,
)
router.get('/extrato', exigirToken, controller.extrato)
router.get('/extratoPendente', exigirToken, controller.extratoPendente)
router.get('/:id', exigirToken, controller.showByMovimentacaoId)
router.get('/usuario/:usuario_id', exigirToken, controller.showByUserId)
router.put('/:id/:usuario_id', exigirToken, controller.update)
router.delete('/:id/:usuario_id', exigirToken, controller.destroy)

export { router as movimentacaoRoutes }

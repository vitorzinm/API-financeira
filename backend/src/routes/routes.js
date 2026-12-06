import express from 'express'
const router = express.Router()

import { usuarioRoutes } from './usuarioRoutes.js'
import { movimentacaoRoutes } from './movimentacaoRoutes.js'
import { autenticaoRoutes } from './autenticacaoRoutes.js'

router.use('/usuarios', usuarioRoutes)
router.use('/movimentacoes', movimentacaoRoutes)
router.use('/autenticacao', autenticaoRoutes)

export { router }

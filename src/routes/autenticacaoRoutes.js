import express from 'express'
import { autenticacaoController as controller } from '../controllers/autenticacaoController.js'

const router = express.Router()

router.post('/', controller.store)

export { router as autenticaoRoutes }

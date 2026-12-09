import express from 'express'
import { usuariosController as controller } from '../controllers/usuarioController.js'
import { exigirToken } from '../middlewares/exigirToken.js'

const router = express.Router()

// router.get('/', controller.index)
router.get('/', exigirToken, controller.show)
router.put('/', exigirToken, controller.update)
router.put('/senha', exigirToken, controller.updateSenha)
router.delete('/', exigirToken, controller.delete)

export { router as usuarioRoutes }

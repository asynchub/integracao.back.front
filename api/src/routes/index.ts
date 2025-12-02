import { Router } from 'express'

export const router = Router()

import { createUsersController } from './controllers/create-users.controller.ts'
import { getUsersController } from './controllers/get-users.controller.ts'

router.post('/users', createUsersController)
router.get('/users', getUsersController)
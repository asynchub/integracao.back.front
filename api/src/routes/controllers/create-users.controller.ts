import { Request, Response } from 'express'
import { prisma } from '../../lib/prisma.ts'

interface CreateUserBody {
  name: string
  email: string
  phone: string
}

export async function createUsersController(req: Request, res: Response) {
  try {

    const { name, email, phone } = req.body as CreateUserBody

    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (user) {
      return res.status(409).json({
        message: 'Usuário já existe!'
      })
    }

    await prisma.user.create({
      data: {
        name, email, phone
      }
    })

    return res.status(204).json()

  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ message: error.message })
    }
  }
}
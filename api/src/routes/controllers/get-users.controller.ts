import { Request, Response } from 'express'
import { prisma } from '../../lib/prisma.ts'

export async function getUsersController(req: Request, res: Response) {
  try {

    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    return res.status(200).json(users)

  } catch (error) {
    if (error instanceof Error) {
      return res.status(500).json({ message: error.message })
    }
  }
}
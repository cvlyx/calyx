import { prisma } from './prisma'
import bcrypt from 'bcrypt'

export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string) {
  return await bcrypt.compare(password, hashedPassword)
}

export async function isAdmin(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  })
  return user?.role === 'admin'
}

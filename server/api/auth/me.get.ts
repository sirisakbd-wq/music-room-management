import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const user = await readBody(event) // หรือดึง ID จาก Session/Token
  // สมมติว่าเช็คจาก ID ที่ส่งมาหรือจาก Cookie ใน Server
  const userData = await prisma.member.findUnique({
    where: { Member_ID: user.id },
    select: { Total_Points: true } // ดึงเฉพาะแต้มมาก็ได้
  })
  return userData
})
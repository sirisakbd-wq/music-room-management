import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const userId = query.id

  if (!userId) {
    return { error: 'No user ID provided' }
  }

  // ดึงข้อมูลจาก Database สดๆ ตาม ID
  const user = await prisma.member.findUnique({
    where: { Member_ID: Number(userId) },
    select: {
      Member_ID: true,
      Name: true,
      Total_Points: true, // ตรวจสอบตัวพิมพ์ใหญ่-เล็กให้ตรงกับ Schema
      role: true
    }
  })

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'User not found',
    })
  }

  return user
})
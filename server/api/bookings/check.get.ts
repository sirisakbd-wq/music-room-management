import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const { roomId, date } = query

  const startDate = new Date(`${date}T00:00:00`)
  const endDate = new Date(`${date}T23:59:59`)

  // ค้นหาการจองที่สถานะไม่ใช่ 'Cancelled' ของห้องนั้นในวันนั้น
  return await prisma.booking.findMany({
    where: {
      Room_ID: Number(roomId),
      Status: { not: 'Cancelled' },
      Start_Time: { gte: startDate, lte: endDate }
    },
    select: {
      Start_Time: true,
      End_Time: true
    },
    orderBy: { Start_Time: 'asc' }
  })
})
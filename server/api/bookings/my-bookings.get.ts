// server/api/admin/bookings/my-bookings.get.ts
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const memberId = Number(query.memberId) // รับค่าจาก frontend

  if (!memberId) {
    throw createError({ statusCode: 400, statusMessage: 'Missing Member ID' })
  }

  try {
    const bookings = await prisma.booking.findMany({
      where: {
        Member_ID: memberId // กรองประวัติเฉพาะของสมาชิกคนนี้
      },
      include: {
        room: true,    // เพื่อแสดงชื่อห้องในหน้าประวัติ
        payment: true  // เพื่อตรวจสอบสถานะการชำระเงิน
      },
      orderBy: {
        Booking_ID: 'desc' // เอาการจองล่าสุดขึ้นก่อน
      }
    })
    return bookings
  } catch (error) {
    throw createError({ statusCode: 500, statusMessage: 'Database Error' })
  }
})
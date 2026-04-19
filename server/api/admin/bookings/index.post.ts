// server/api/admin/bookings/index.post.ts
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // สร้าง DateTime Object สำหรับ Start และ End Time
  const startStr = `${body.date}T${body.time}:00`
  const startTime = new Date(startStr)
  const endTime = new Date(startTime.getTime() + (body.duration * 3600000))

  try {
    // ตรวจสอบการจองซ้ำอีกครั้ง (Double Check)
    const conflict = await prisma.booking.findFirst({
      where: {
        Room_ID: body.roomId,
        Status: { not: 'Cancelled' },
        AND: [
          { Start_Time: { lt: endTime } },
          { End_Time: { gt: startTime } }
        ]
      }
    })

    if (conflict) {
      throw createError({ statusCode: 400, message: 'เวลานี้มีการจองแล้ว' })
    }

    // บันทึกข้อมูล
    const newBooking = await prisma.booking.create({
      data: {
        Member_ID: body.memberId,
        Room_ID: body.roomId,
        Booking_Date: new Date(body.date),
        Start_Time: startTime,
        End_Time: endTime,
        Duration_Hour: body.duration,
        Status: 'Pending'
      }
    })

    return newBooking
  } catch (error: any) {
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Database Error'
    })
  }
})
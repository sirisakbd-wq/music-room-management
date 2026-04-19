import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  
  try {
    const booking = await prisma.booking.findUnique({
      where: { Booking_ID: Number(id) },
      include: {
        room: true,
        member: true,
        payment: true // เพิ่มการดึงข้อมูล payment เพื่อให้แอดมินดูสลิปได้
      }
    })

    if (!booking) {
      throw createError({ statusCode: 404, message: 'ไม่พบข้อมูลการจอง' })
    }

    return booking
  } catch (error) {
    throw createError({ statusCode: 500, message: 'Database Error' })
  }
})
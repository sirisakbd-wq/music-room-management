import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  // 1. ดึง ID จาก URL (เช่น /api/admin/bookings/4 -> จะได้เลข 4)
  const id = getRouterParam(event, 'id') 
  
  // 2. รับค่า status ที่ส่งมาจากหน้าบ้าน (Confirmed หรือ Cancelled)
  const body = await readBody(event) 

  try {
    // 3. สั่ง Update ลงฐานข้อมูล
    const updatedBooking = await prisma.booking.update({
      where: { 
        Booking_ID: Number(id) 
      },
      data: { 
        Status: body.status 
      }
    })

    return { success: true, updatedBooking }
  } catch (error) {
    // กรณีหา ID ไม่เจอหรือ Database มีปัญหา
    throw createError({
      statusCode: 500,
      statusMessage: 'ไม่สามารถอัปเดตสถานะได้ กรุณาตรวจสอบ ID หรือการเชื่อมต่อฐานข้อมูล'
    })
  }
})
// server/api/admin/bookings.get.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const data = await prisma.booking.findMany({
      include: {
        member: true,  // ดึงข้อมูลผู้ใช้งาน (ชื่อ, อีเมล)
        room: true,    // ดึงข้อมูลห้อง (ชื่อห้อง, ราคาต่อชั่วโมง)
        payment: true  // ดึงข้อมูลการชำระเงิน (รูปสลิป)
      },
      orderBy: {
        // แนะนำให้ใช้ Booking_ID เพื่อป้องกัน Error หากไม่มี field createdAt ใน schema
        Booking_ID: 'desc' 
      }
    })
    
    return data
  } catch (error: any) {
    console.error('Fetch Bookings Error:', error)
    
    // ใช้ createError ให้ถูกต้องตามมาตรฐาน Nuxt 3
    throw createError({
      statusCode: 500,
      statusMessage: 'ไม่สามารถดึงข้อมูลการจองได้',
      data: error.message
    })
  }
})
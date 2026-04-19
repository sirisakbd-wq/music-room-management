import { PrismaClient } from '@prisma/client'
import { readMultipartFormData } from 'h3'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const formData = await readMultipartFormData(event)
  
  if (!formData) {
    throw createError({ statusCode: 400, statusMessage: 'ไม่มีข้อมูลไฟล์ส่งมา' })
  }

  // ดึงค่าจาก FormData
  const bookingId = formData.find(f => f.name === 'Booking_ID')?.data.toString()
  const file = formData.find(f => f.name === 'file')

  if (!bookingId || !file) {
    throw createError({ statusCode: 400, statusMessage: 'ข้อมูลไม่ครบถ้วน' })
  }

  // ในที่นี้สมมติว่าคุณบันทึกรูปเป็น Base64 หรือเก็บไฟล์ลงเครื่อง
  const base64Image = `data:${file.type};base64,${file.data.toString('base64')}`

  // 1. สร้างข้อมูลการชำระเงินในตาราง Payment
  const payment = await prisma.payment.create({
    data: {
      Booking_ID: Number(bookingId),
      Amount: 0, // คุณสามารถดึงราคาห้องมาใส่ตรงนี้ได้
      Payment_Date: new Date(),
      Payment_Image: base64Image, // เก็บรูปสลิป
      Status: 'Pending'
    }
  })

  // 2. อัปเดตสถานะการจองเป็น 'Waiting For Review' (รอตรวจสอบ)
  await prisma.booking.update({
    where: { Booking_ID: Number(bookingId) },
    data: { Status: 'Waiting For Review' }
  })

  return { success: true, payment }
})
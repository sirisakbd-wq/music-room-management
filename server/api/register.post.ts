import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { username, password, name, phone, email } = body

  try {
    // ตรวจสอบว่ามี Username หรือ Email นี้ในระบบหรือยัง
    const existingUser = await prisma.member.findFirst({
      where: {
        OR: [
          { Username: username },
          { Email: email }
        ]
      }
    })

    if (existingUser) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Username หรือ Email นี้ถูกใช้งานแล้ว'
      })
    }

    // บันทึกข้อมูลสมาชิกใหม่
    const newMember = await prisma.member.create({
      data: {
        Username: username,
        Password: password, // ในอนาคตแนะนำให้ทำ Password Hashing เพื่อความปลอดภัย
        Name: name,
        Phone: phone,
        Email: email,
        Total_Points: 0
      }
    })

    return {
      success: true,
      message: 'สมัครสมาชิกสำเร็จ',
      data: newMember
    }
  } catch (error: any) {
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'เกิดข้อผิดพลาดในการเชื่อมต่อฐานข้อมูล'
    })
  }
})
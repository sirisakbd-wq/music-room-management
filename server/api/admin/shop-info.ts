import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async () => {
  try {
    // ดึงข้อมูลการตั้งค่าร้านจากฐานข้อมูล (สมมติว่าใช้ ID: 1)
    const config = await prisma.shopConfig.findFirst({
      where: { id: 1 }
    })

    if (!config) {
      // คืนค่าพื้นฐานหากไม่มีในฐานข้อมูล
      return {
        bankName: 'ธนาคารกสิกรไทย',
        accountNumber: '000-0-00000-0',
        accountName: 'บจก. มิวสิค สตูดิโอ',
        qrCodeImage: null
      }
    }

    return config
  } catch (error) {
    throw createError({ statusCode: 500, message: 'Failed to fetch shop config' })
  }
})
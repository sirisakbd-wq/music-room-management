import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const method = event.method

  // GET: ดึงรายการห้องซ้อมทั้งหมด
  if (method === 'GET') {
    return await prisma.room.findMany({
      orderBy: { Room_ID: 'asc' }
    })
  }

  // POST: เพิ่มห้องซ้อมใหม่
  if (method === 'POST') {
    const body = await readBody(event)
    return await prisma.room.create({
      data: {
        Room_Name: body.Room_Name,
        Room_Type: body.Room_Type,
        Room_Image: body.Room_Image,
        Price_Hour: Number(body.Price_Hour),
        Status: 'Available'
      }
    })
  }

  // PATCH: อัปเดตข้อมูลห้อง หรือเปลี่ยนสถานะ
  if (method === 'PATCH') {
    const body = await readBody(event)
    return await prisma.room.update({
      where: { Room_ID: Number(body.Room_ID) },
      data: {
        Room_Name: body.Room_Name,
        Room_Type: body.Room_Type,
        Room_Image: body.Room_Image,
        Price_Hour: Number(body.Price_Hour),
        Status: body.Status
      }
    })
  }

  // DELETE: ลบห้องซ้อม
  if (method === 'DELETE') {
    const body = await readBody(event)
    return await prisma.room.delete({
      where: { Room_ID: Number(body.Room_ID) }
    })
  }
})
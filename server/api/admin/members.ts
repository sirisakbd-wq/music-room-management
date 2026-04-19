import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const method = event.method
  const query = getQuery(event)

  // --- GET: ดึงข้อมูลสมาชิก ---
  if (method === 'GET') {
    if (query.id) {
      const member = await prisma.member.findUnique({
        where: { Member_ID: Number(query.id) },
        select: {
          Member_ID: true,
          Name: true,
          Total_Points: true, 
          role: true,
          Phone: true,
          Email: true
        }
      })
      
      if (!member) {
        throw createError({ statusCode: 404, statusMessage: 'ไม่พบสมาชิก' })
      }
      return member
    }

    return await prisma.member.findMany({
      orderBy: { Member_ID: 'desc' }
    })
  }

  // --- PATCH: แก้ไขข้อมูลสมาชิก ---
  if (method === 'PATCH') {
    const body = await readBody(event)
    return await prisma.member.update({
      where: { Member_ID: Number(body.Member_ID) },
      data: {
        Name: body.Name,
        Phone: body.Phone,
        Email: body.Email,
        Total_Points: body.Total_Points !== undefined ? Number(body.Total_Points) : undefined
      }
    })
  }

  // --- DELETE: ลบสมาชิก ---
  if (method === 'DELETE') {
    const body = await readBody(event)
    return await prisma.member.delete({
      where: { Member_ID: Number(body.Member_ID) }
    })
  }
})
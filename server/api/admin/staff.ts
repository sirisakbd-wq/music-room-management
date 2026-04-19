import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const method = event.method

  if (method === 'GET') {
    return await prisma.staff.findMany({ orderBy: { id: 'asc' } })
  }

  // --- อนุมัติพนักงาน และรัน Staff_Code ---
  if (method === 'PATCH') {
    const body = await readBody(event)
    
    if (body.action === 'APPROVE') {
      // 1. นับจำนวนพนักงานที่ถูกอนุมัติแล้ว เพื่อรันเลขต่อ
      const approvedCount = await prisma.staff.count({ where: { IsApproved: true } })
      const nextNumber = (approvedCount + 1).toString().padStart(2, '0') // เช่น "01", "02"
      
      return await prisma.staff.update({
        where: { id: Number(body.id) },
        data: {
          IsApproved: true,
          Staff_Code: nextNumber
        }
      })
    }
  }

  if (method === 'POST') {
    const body = await readBody(event)
    return await prisma.staff.create({
      data: {
        Username: body.Username,
        Password: body.Password,
        Name: body.Name,
        Phone: body.Phone,
        Staff_Code: `PENDING-${Math.floor(Math.random() * 1000)}`, // รหัสชั่วคราว
        IsApproved: false
      }
    })
  }

  if (method === 'DELETE') {
    const body = await readBody(event)
    return await prisma.staff.delete({ where: { id: Number(body.id) } })
  }
})
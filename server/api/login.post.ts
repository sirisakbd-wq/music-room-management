import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { username, password } = body

  console.log(`🔍 กำลังตรวจสอบการ Login สำหรับ Username: ${username}`)

  // 1. ตรวจสอบ Owner
  const owner = await prisma.owner.findUnique({ where: { Username: username } })
  if (owner && owner.Password === password) {
    console.log(`✅ [LOGIN SUCCESS]: พบข้อมูลในฐานข้อมูล [บทบาท: เจ้าของร้าน (OWNER)] - ชื่อ: ${owner.Name}`)
    return { name: owner.Name, role: 'OWNER' }
  }

  // 2. ตรวจสอบ Staff
  const staff = await prisma.staff.findUnique({ where: { Username: username } })
  if (staff && staff.Password === password) {
    if (!staff.IsApproved) {
      console.log(`⚠️ [LOGIN DENIED]: พนักงาน ${staff.Name} ยังไม่ได้รับการอนุมัติ`)
      throw createError({ statusCode: 403, statusMessage: 'บัญชียังไม่ได้รับการอนุมัติ' })
    }
    console.log(`✅ [LOGIN SUCCESS]: พบข้อมูลในฐานข้อมูล [บทบาท: พนักงาน (STAFF)] - รหัส: ${staff.Staff_Code}`)
    return { name: staff.Name, role: 'STAFF', code: staff.Staff_Code }
  }

 // ตรวจสอบในตาราง Member (ลูกค้า)
  const member = await prisma.member.findUnique({
    where: { Username: username }
  })

  if (member && member.Password === password) {
    return { 
      id: member.Member_ID,
      name: member.Name, 
      role: 'CUSTOMER',
      points: member.Total_Points // ส่งแต้มกลับไปด้วย
    }
  }

  console.log(`❌ [LOGIN FAILED]: Username หรือ Password ไม่ถูกต้อง สำหรับ: ${username}`)
  throw createError({ statusCode: 401, statusMessage: 'Login ไม่สำเร็จ' })
})
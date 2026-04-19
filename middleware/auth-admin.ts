// middleware/auth-admin.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const userCookie = useCookie('user_data')
  const user = userCookie.value as { role: string } | null

  // ถ้าไม่ได้ล็อกอิน หรือไม่ใช่ OWNER/STAFF ให้ดีดกลับหน้าแรก
  if (!user || (user.role !== 'OWNER' && user.role !== 'STAFF')) {
    return navigateTo('/')
  }
})
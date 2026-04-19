<template>
  <div class="min-h-screen bg-[#05070a] flex text-slate-300 font-sans">
    <aside class="w-72 bg-[#0b0f17] border-r border-white/5 flex flex-col sticky top-0 h-screen">
      <div class="p-8 border-b border-white/5 text-center">
        <h2 class="text-2xl font-black text-white tracking-tighter">🎸 ADMIN PANEL</h2>
        <p class="text-[10px] text-emerald-500 font-bold tracking-[0.3em] mt-1 uppercase">Management System</p>
      </div>
      <nav class="flex-1 p-6 space-y-2">
        <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Main Menu</div>
        <NuxtLink to="/admin" class="nav-link active">📊 แแดชบอร์ดภาพรวม</NuxtLink>
        <NuxtLink to="/admin/managebooking" class="nav-link">📅 จัดการการจอง</NuxtLink>
        <NuxtLink to="/admin/rooms" class="nav-link">🏠 จัดการห้องซ้อม</NuxtLink>
        <NuxtLink to="/admin/members" class="nav-link">👥 จัดการข้อมูลสมาชิก</NuxtLink>
        <div v-if="userCookie?.role === 'OWNER'" class="pt-6">
          <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Owner Only</div>
          <NuxtLink to="/admin/staff" class="nav-link">🛡️ จัดการพนักงาน</NuxtLink>
          <NuxtLink to="/admin/constants" class="nav-link">⚙️ จัดการข้อมูลค่าคงที่</NuxtLink>
        </div>
      </nav>
      <div class="p-6 border-t border-white/5 bg-black/20">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white uppercase">
            {{ userCookie?.name?.charAt(0) }}
          </div>
          <div class="overflow-hidden">
            <p class="text-xs font-bold text-white truncate">{{ userCookie?.name }}</p>
            <p class="text-[9px] text-slate-500 uppercase">{{ userCookie?.role }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="w-full py-2 rounded-lg bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white text-xs font-bold transition-all border border-rose-600/20">
          ออกจากระบบ
        </button>
      </div>
    </aside>

    <main class="flex-1 overflow-y-auto">
      <header class="h-20 bg-[#0b0f17]/50 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-10 sticky top-0 z-30">
        <div>
          <h1 class="text-xl font-bold text-white">Dashboard Overview</h1>
          <p class="text-xs text-slate-500">ยินดีต้อนรับกลับมา, มีรายการรอตรวจสอบ {{ stats.pendingReview }} รายการ</p>
        </div>
        <div class="flex items-center gap-4">
          <button class="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white relative">
            🔔 <span v-if="stats.pendingReview > 0" class="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
          </button>
        </div>
      </header>

      <div class="p-10">
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-10">
  <div class="stat-box">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold text-slate-500 uppercase">ยอดจองทั้งหมด</span>
      <span class="p-2 bg-blue-500/10 rounded-lg text-blue-500 text-sm">📅</span>
    </div>
    <p class="text-3xl font-black text-white">{{ stats.totalBookings }}</p>
    <p class="text-[10px] text-slate-500 mt-2">รายการจองทุกสถานะ</p>
  </div>

  <div class="stat-box ring-1 ring-amber-500/30 bg-amber-500/5">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold text-amber-500 uppercase">รออนุมัติสลิป</span>
      <span class="p-2 bg-amber-500/10 rounded-lg text-amber-500 text-sm">💰</span>
    </div>
    <p class="text-3xl font-black text-white">{{ stats.pendingReview }}</p>
    <p class="text-[10px] text-amber-500 mt-2 font-bold" v-if="stats.pendingReview > 0">⚡ ต้องตรวจสอบด่วน</p>
    <p class="text-[10px] text-slate-500 mt-2" v-else>ไม่มีรายการค้าง</p>
  </div>

  <div class="stat-box">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold text-slate-500 uppercase">ห้องซ้อมทั้งหมด</span>
      <span class="p-2 bg-indigo-500/10 rounded-lg text-indigo-500 text-sm">🏠</span>
    </div>
    <p class="text-3xl font-black text-white">{{ stats.totalRooms }}</p>
    <p class="text-[10px] text-indigo-400 mt-2">พร้อมให้บริการ</p>
  </div>

  <div class="stat-box ring-1 ring-rose-500/20 bg-rose-500/5">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold text-rose-500 uppercase">ยกเลิกการจอง</span>
      <span class="p-2 bg-rose-500/10 rounded-lg text-rose-500 text-sm">🚫</span>
    </div>
    <p class="text-3xl font-black text-white">{{ stats.totalCancelled }}</p>
    <p class="text-[10px] text-slate-500 mt-2">รายการที่ถูกยกเลิก</p>
  </div>

  <div class="stat-box">
    <div class="flex justify-between items-start mb-4">
      <span class="text-xs font-bold text-slate-500 uppercase">รายได้สำเร็จ</span>
      <span class="p-2 bg-purple-500/10 rounded-lg text-purple-500 text-sm">💎</span>
    </div>
    <p class="text-3xl font-black text-indigo-400">฿{{ stats.totalRevenue.toLocaleString() }}</p>
    <p class="text-[10px] text-slate-500 mt-2">จาก Confirmed เท่านั้น</p>
  </div>
</div>

        <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div class="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
            <div>
              <h3 class="text-lg font-bold text-white">Recent Activities</h3>
              <p class="text-xs text-slate-500">5 รายการล่าสุดที่เพิ่งทำรายการเข้ามา</p>
            </div>
            <NuxtLink to="/admin/managebooking" class="text-xs font-bold text-blue-500 hover:text-blue-400 flex items-center gap-1">
              จัดการทั้งหมด <span>→</span>
            </NuxtLink>
          </div>
          <table class="w-full text-left text-sm">
            <thead class="bg-white/5 text-slate-500 uppercase text-[10px] font-bold">
              <tr>
                <th class="px-8 py-4">ลูกค้า</th>
                <th class="px-8 py-4">ห้อง</th>
                <th class="px-8 py-4">วัน-เวลา</th>
                <th class="px-8 py-4 text-center">สถานะ</th>
                <th class="px-8 py-4 text-right">การจัดการ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="book in recentBookings" :key="book.Booking_ID" class="hover:bg-white/[0.02] transition group">
                <td class="px-8 py-5">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-xs font-bold text-indigo-400">
                      {{ book.member?.Name?.charAt(0) }}
                    </div>
                    <span class="font-bold text-white">{{ book.member?.Name }}</span>
                  </div>
                </td>
                <td class="px-8 py-5">
                  <span class="px-2 py-1 bg-white/5 rounded border border-white/5 text-xs text-slate-300">
                    {{ book.room?.Room_Name }}
                  </span>
                </td>
                <td class="px-8 py-5 text-slate-400 text-xs">
                  <div>{{ formatDate(book.Start_Time) }}</div>
                  <div class="text-[10px] text-slate-600">{{ formatTime(book.Start_Time) }} - {{ formatTime(book.End_Time) }}</div>
                </td>
                <td class="px-8 py-5 text-center">
                  <span :class="getStatusUI(book.Status).class" class="px-3 py-1 rounded-full text-[10px] font-bold border">
                    {{ getStatusUI(book.Status).text }}
                  </span>
                </td>
                <td class="px-8 py-5 text-right">
                  <button @click="navigateTo('/admin/managebooking')" class="opacity-0 group-hover:opacity-100 bg-white/5 hover:bg-indigo-600 hover:text-white text-slate-400 px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all">
                    ไปที่รายการ
                  </button>
                </td>
              </tr>
              <tr v-if="recentBookings.length === 0">
                <td colspan="5" class="px-8 py-20 text-center text-slate-500 italic">ไม่มีข้อมูลการจองล่าสุด</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'

// --- Configuration ---
definePageMeta({
  middleware: 'auth-admin'
})

const userCookie = useCookie('user_data')

// --- Data Fetching ---
// ดึงข้อมูลพื้นฐานที่จำเป็นสำหรับ Dashboard
const { data: allBookings, refresh: refreshBookings } = await useFetch('/api/admin/bookings')
const { data: allMembers } = await useFetch('/api/admin/members')
const { data: allRooms } = await useFetch('/api/admin/rooms')

// --- Stats Calculation ---
const stats = computed(() => {
  const bookings = allBookings.value || []
  const members = allMembers.value || []
  const rooms = allRooms.value || []
  
  // 1. คำนวณรายได้ทั้งหมด (เฉพาะรายการที่อนุมัติแล้ว)
  const revenue = bookings
    .filter(b => b.Status === 'Confirmed')
    .reduce((sum, b) => sum + (b.Duration_Hour * (b.room?.Price_Hour || 0)), 0)

  return {
    // จำนวนการจองทั้งหมด
    totalBookings: bookings.length,
    // จำนวนรายการที่ยกเลิก
    totalCancelled: bookings.filter(b => b.Status === 'Cancelled').length,
    // จำนวนห้องซ้อมทั้งหมด
    totalRooms: rooms.length,
    // จำนวนรายการที่รอตรวจสอบสลิป
    pendingReview: bookings.filter(b => 
      b.Status === 'Waiting For Review' || (b.Status === 'Pending' && b.Slip_Image)
    ).length,
    // จำนวนสมาชิกทั้งหมด
    totalMembers: members.length,
    // ยอดเงินรวม
    totalRevenue: revenue
  }
})

// ดึง 5 รายการล่าสุดมาแสดงใน Table
const recentBookings = computed(() => {
  return [...(allBookings.value || [])]
    .sort((a, b) => b.Booking_ID - a.Booking_ID)
    .slice(0, 5)
})

// --- UI Helpers ---
const getStatusUI = (status) => {
  switch (status) {
    case 'Confirmed': 
      return { text: 'อนุมัติแล้ว', class: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' }
    case 'Waiting For Review': 
      return { text: 'รอตรวจสอบ', class: 'bg-amber-500/10 text-amber-500 border-amber-500/20' }
    case 'Cancelled': 
      return { text: 'ยกเลิก', class: 'bg-rose-500/10 text-rose-500 border-rose-500/20' }
    default: 
      return { text: 'รอชำระเงิน', class: 'bg-slate-500/10 text-slate-500 border-slate-500/20' }
  }
}

const formatDate = (d) => {
  if (!d) return '-'
  return new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })
}

const formatTime = (d) => {
  if (!d) return '-'
  return new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })
}

// --- Action Handlers ---
const handleLogout = async () => {
  if (!userCookie.value) return
  
  const result = await Swal.fire({
    title: 'คุณแน่ใจใช่ไหม?',
    text: "คุณต้องการออกจากระบบใช่หรือไม่?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    cancelButtonColor: '#475569',
    confirmButtonText: 'ใช่, ออกจากระบบ',
    cancelButtonText: 'ยกเลิก',
    background: '#0b0f17',
    color: '#fff',
    borderRadius: '20px'
  })

  if (result.isConfirmed) {
    userCookie.value = null 
    // ใช้ window.location เพื่อรีเฟรชสถานะแอปทั้งหมด
    window.location.href = '/'
  }
}
</script>

<style scoped>
.nav-link {
  @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all;
}
.nav-link.active {
  @apply bg-blue-600/10 text-blue-400 border border-blue-600/20 font-bold;
}
.stat-box {
  @apply bg-[#0b0f17] border border-white/5 p-8 rounded-[2rem] shadow-lg transition-transform hover:scale-[1.02] duration-300;
}
</style>
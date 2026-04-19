<template>
  <div class="flex min-h-screen bg-[#05070a] text-slate-300 font-sans">
    <aside class="w-72 bg-[#0b0f17] border-r border-white/5 flex flex-col sticky top-0 h-screen z-40">
      <div class="p-8 border-b border-white/5 text-center">
        <h2 class="text-2xl font-black text-white tracking-tighter">🎸 ADMIN PANEL</h2>
        <p class="text-[10px] text-emerald-500 font-bold tracking-[0.3em] mt-1 uppercase">Management System</p>
      </div>

      <nav class="flex-1 p-6 space-y-2">
        <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Main Menu</div>
        <NuxtLink to="/admin" class="nav-link">📊 แดชบอร์ดภาพรวม</NuxtLink>
        <NuxtLink to="/admin/managebooking" class="nav-link active">📅 จัดการการจอง</NuxtLink>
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
          <div class="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white">
            {{ userCookie?.name?.charAt(0).toUpperCase() }}
          </div>
          <div class="overflow-hidden">
            <p class="text-xs font-bold text-white truncate">{{ userCookie?.name }}</p>
            <p class="text-[9px] text-slate-500 uppercase">{{ userCookie?.role }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="w-full py-2.5 rounded-xl bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white text-xs font-bold transition-all border border-rose-600/20">
          ออกจากระบบ
        </button>
      </div>
    </aside>

    <main class="flex-1 p-10">
      <div v-if="error" class="max-w-6xl mx-auto mb-6 bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-500 text-xs flex items-center gap-3">
        <span>⚠️</span> เกิดข้อผิดพลาด: {{ error.message }}
      </div>

      <div class="max-w-6xl mx-auto">
        <header class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="border-l-4 border-indigo-500 pl-6">
            <h1 class="text-4xl font-black text-white uppercase italic tracking-tighter">Booking Approvals</h1>
            <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">ตรวจสอบและอนุมัติรายการจองห้องซ้อม</p>
          </div>

          <div class="flex bg-white/5 p-1 rounded-2xl border border-white/5">
            <button v-for="t in ['ALL', 'Waiting For Review', 'Confirmed']" :key="t"
              @click="filterTab = t"
              :class="[
                'px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all',
                filterTab === t ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'
              ]"
            >
              {{ t === 'ALL' ? 'ทั้งหมด' : (t === 'Confirmed' ? 'อนุมัติแล้ว' : 'รอตรวจสอบ') }}
            </button>
          </div>
        </header>

        <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div v-if="pending" class="py-40 text-center">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-indigo-500 mb-4"></div>
            <p class="italic text-slate-500 text-sm tracking-widest">LOADING BOOKINGS...</p>
          </div>

          <table v-else class="w-full border-collapse">
            <thead>
              <tr class="bg-white/5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                <th class="p-8 text-left">Room</th>
                <th class="p-8 text-left">Member</th>
                <th class="p-8 text-left">วัน/เวลา</th>
                <th class="p-8 text-left">Slip</th>
                <th class="p-8 text-left">Status</th>
                <th class="p-8 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr v-for="book in filteredBookings" :key="book.Booking_ID" class="group hover:bg-white/[0.02] transition-colors">
                <td class="p-8">
                  <p class="text-white font-black text-lg italic uppercase tracking-tighter">{{ book.room?.Room_Name }}</p>
                  <p class="text-[9px] font-mono text-slate-500">#{{ book.Booking_ID }}</p>
                </td>
                <td class="p-8">
                  <p class="text-xs font-bold text-indigo-400">{{ book.member?.Name }}</p>
                </td>
                <td class="p-8">
                  <p class="text-sm font-bold text-white">{{ formatDate(book.Start_Time) }}</p>
                  <p class="text-[10px] font-bold text-slate-500 mt-1 uppercase">
                    {{ formatTime(book.Start_Time) }} - {{ formatTime(book.End_Time) }}
                  </p>
                </td>
                <td class="p-8">
                  <div v-if="book.payment?.Payment_Image || book.Slip_Image" class="relative inline-block group/slip">
                    <img :src="book.payment?.Payment_Image || book.Slip_Image" 
                         @click="selectedSlip = (book.payment?.Payment_Image || book.Slip_Image)" 
                         class="w-14 h-14 object-cover rounded-xl border border-white/10 cursor-zoom-in hover:border-indigo-500 transition-all shadow-lg" />
                  </div>
                  <span v-else class="text-[9px] font-black text-slate-700 uppercase italic">No Slip</span>
                </td>
                <td class="p-8">
                  <span :class="statusClass(book.Status)" class="px-4 py-1.5 rounded-full text-[10px] font-black uppercase border">
                    {{ book.Status }}
                  </span>
                </td>
                <td class="p-8 text-right">
                  <div v-if="book.Status === 'Pending' || book.Status === 'Waiting For Review'" class="flex justify-end gap-3">
                    <button @click="handleAction(book.Booking_ID, 'Confirmed')" 
                            class="bg-emerald-600 hover:bg-emerald-500 text-white w-10 h-10 flex items-center justify-center rounded-xl transition-all shadow-lg shadow-emerald-900/20">
                      ✓
                    </button>
                    <button @click="handleAction(book.Booking_ID, 'Cancelled')" 
                            class="bg-white/5 hover:bg-rose-600 text-slate-400 hover:text-white w-10 h-10 flex items-center justify-center rounded-xl transition-all">
                      ✕
                    </button>
                  </div>
                  <div v-else class="text-[10px] font-bold text-slate-600 italic uppercase">Processed</div>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="!pending && !filteredBookings?.length" class="py-40 text-center opacity-30">
            <p class="text-xs font-black uppercase tracking-[0.5em]">No records in this category</p>
          </div>
        </div>
      </div>
    </main>

    <Transition name="fade">
      <div v-if="selectedSlip" class="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6" @click="selectedSlip = null">
        <div class="relative max-w-lg w-full" @click.stop>
          <img :src="selectedSlip" class="w-full h-auto rounded-[2.5rem] border border-white/10" />
          <button @click="selectedSlip = null" class="absolute -top-12 right-0 text-white font-black text-xs uppercase">Close [esc]</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'

definePageMeta({ middleware: 'auth-admin' })

const userCookie = useCookie('user_data')
const selectedSlip = ref(null)
const filterTab = ref('ALL')

// แก้ไข Path ให้ตรงกับโครงสร้างไฟล์ server/api/admin/bookings.get.ts
const { data: bookings, refresh, pending, error } = await useFetch('/api/admin/bookings', {
  key: 'admin-bookings-list',
  // แนะนำให้ใช้ server: true (ค่าเริ่มต้น) เพื่อความเร็ว แต่ถ้ามีปัญหา Hydration ค่อยใช้ false
  server: false 
})

// Logic สำหรับกรองข้อมูลในตาราง
const filteredBookings = computed(() => {
  if (!bookings.value) return []
  if (filterTab.value === 'ALL') return bookings.value
  
  // ปรับ Logic การกรองให้ครอบคลุมสถานะที่ต้องการตรวจสอบ
  if (filterTab.value === 'Waiting For Review') {
    return bookings.value.filter(b => b.Status === 'Waiting For Review')
  }
  
  return bookings.value.filter(b => b.Status === filterTab.value)
})

const handleAction = async (id, status) => {
  const isConfirm = status === 'Confirmed'
  
  const result = await Swal.fire({
    title: isConfirm ? 'ยืนยันการรับชำระเงิน?' : 'ยกเลิกรายการจอง?',
    text: isConfirm ? 'หลังจากยืนยันแล้ว สถานะจะเปลี่ยนเป็นจองสำเร็จ' : 'รายการจองจะถูกยกเลิกทันที',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: isConfirm ? '#10b981' : '#e11d48',
    cancelButtonColor: '#475569',
    background: '#0b0f17',
    color: '#fff',
    confirmButtonText: 'ยืนยัน',
    cancelButtonText: 'ปิด',
    borderRadius: '1.5rem'
  })

  if (result.isConfirmed) {
    try {
      /**
       * สำคัญ: จากรูปโครงสร้างไฟล์ของคุณ 
       * ไฟล์ patch อยู่ที่ server/api/admin/bookings/[id].patch.ts
       * ดังนั้น Path ที่เรียกต้องเป็น /api/admin/bookings/${id}
       */
      await $fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        body: { status: status } // ส่งสถานะใหม่ไปที่ backend
      })

      await refresh() // รีเฟรชข้อมูลในหน้าจอ
      
      Swal.fire({ 
        icon: 'success', 
        title: 'อัปเดตสถานะสำเร็จ', 
        background: '#0b0f17', 
        color: '#fff', 
        timer: 1500, 
        showConfirmButton: false 
      })
    } catch (e) {
      console.error('Update Error:', e)
      Swal.fire({ 
        icon: 'error', 
        title: 'เกิดข้อผิดพลาด', 
        text: e.response?._data?.message || 'ไม่สามารถอัปเดตสถานะได้', 
        background: '#0b0f17', 
        color: '#fff' 
      })
    }
  }
}

const handleLogout = async () => {
  const result = await Swal.fire({
    title: 'ออกจากระบบ?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    background: '#0b0f17',
    color: '#fff',
    confirmButtonText: 'ตกลง',
    cancelButtonText: 'ยกเลิก'
  })

  if (result.isConfirmed) {
    userCookie.value = null
    window.location.href = '/'
  }
}

// Helper functions สำหรับการแสดงผล
const formatDate = (d) => d ? new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'
const formatTime = (d) => d ? new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) : '-'

const statusClass = (s) => {
  const base = 'px-3 py-1 rounded-full text-[10px] font-bold border '
  if (s === 'Pending') return base + 'bg-amber-500/10 text-amber-500 border-amber-500/20'
  if (s === 'Waiting For Review') return base + 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 animate-pulse'
  if (s === 'Confirmed') return base + 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
  return base + 'bg-rose-500/10 text-rose-500 border-rose-500/20'
}
</script>

<style scoped>
.nav-link { @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all; }
.nav-link.active { @apply bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 font-black; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: scale(0.95); }
</style>
<template>
  <div class="flex min-h-screen bg-[#05070a] text-slate-300 font-sans selection:bg-indigo-500/30">
    
    <aside class="w-72 bg-[#0b0f17] border-r border-white/5 flex flex-col sticky top-0 h-screen z-40">
      <div class="p-8 border-b border-white/5 text-center">
        <h2 class="text-2xl font-black text-white tracking-tighter">🎸 ADMIN PANEL</h2>
        <p class="text-[10px] text-emerald-500 font-bold tracking-[0.3em] mt-1 uppercase">Management System</p>
      </div>
      <nav class="flex-1 p-6 space-y-2">
        <NuxtLink to="/admin" class="nav-link">📊 แดชบอร์ดภาพรวม</NuxtLink>
        <NuxtLink to="/admin/managebooking" class="nav-link">📅 จัดการการจอง</NuxtLink>
        <NuxtLink to="/admin/rooms" class="nav-link">🏠 จัดการห้องซ้อม</NuxtLink>
        <NuxtLink to="/admin/members" class="nav-link">👥 จัดการข้อมูลสมาชิก</NuxtLink>
        <div v-if="userCookie?.role === 'OWNER'" class="pt-6 border-t border-white/5 mt-4">
          <NuxtLink to="/admin/staff" class="nav-link active">🛡️ จัดการพนักงาน</NuxtLink>
          <NuxtLink to="/admin/constants" class="nav-link">⚙️ จัดการข้อมูลค่าคงที่</NuxtLink>
        </div>
      </nav>
      
      <div class="p-6 border-t border-white/5 bg-black/20">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">
            {{ userCookie?.name?.charAt(0) }}
          </div>
          <div class="overflow-hidden">
            <p class="text-xs font-bold text-white truncate">{{ userCookie?.name }}</p>
            <p class="text-[9px] text-slate-500 uppercase">{{ userCookie?.role }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="w-full py-2 rounded-lg bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white text-xs font-bold transition-all border border-rose-500/20">
          ออกจากระบบ
        </button>
      </div>
    </aside>

    <main class="flex-1 p-10 overflow-y-auto">
      <div class="flex justify-between items-center mb-10">
        <div class="border-l-4 border-indigo-500 pl-6">
          <h1 class="text-3xl font-black text-white uppercase italic tracking-tighter">Staff Management</h1>
          <p class="text-sm text-slate-500">จัดการสิทธิ์พนักงานและการรันรหัสประจำตัว</p>
        </div>
        <button @click="showModal = true" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-indigo-900/20 flex items-center gap-3 active:scale-95">
          <span class="text-xl">+</span> เพิ่มพนักงานใหม่
        </button>
      </div>

      <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <table class="w-full text-left border-collapse">
          <thead class="bg-white/[0.02] border-b border-white/5 text-slate-500 uppercase text-[11px] font-black tracking-[0.1em]">
            <tr>
              <th class="px-8 py-6">พนักงาน</th>
              <th class="px-8 py-6">Username</th>
              <th class="px-8 py-6">รหัสพนักงาน</th>
              <th class="px-8 py-6 text-center">สถานะการอนุมัติ</th>
              <th class="px-8 py-6 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="person in staffList" :key="person.id" class="hover:bg-white/[0.01] transition-all duration-300 group">
              <td class="px-8 py-6">
                <div class="flex items-center gap-4">
                  <div class="relative">
                    <div class="w-10 h-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-black text-sm border border-indigo-500/20 group-hover:scale-110 transition-transform">
                      {{ person.Name.charAt(0) }}
                    </div>
                    <div :class="person.IsApproved ? 'bg-emerald-500' : 'bg-amber-500'" class="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#0b0f17]"></div>
                  </div>
                  <div class="flex flex-col">
                    <span class="font-bold text-white text-sm tracking-tight">{{ person.Name }}</span>
                    <span class="text-[10px] text-slate-500 font-medium italic">สมัครเข้ามาลำดับที่ #{{ person.id }}</span>
                  </div>
                </div>
              </td>
              <td class="px-8 py-6">
                <span class="font-mono text-xs text-indigo-400/80 bg-indigo-400/5 px-2 py-1 rounded-md">@{{ person.Username }}</span>
              </td>
              <td class="px-8 py-6">
                <div v-if="person.IsApproved" class="inline-flex items-center gap-2 font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 shadow-sm shadow-emerald-950/20">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {{ person.Staff_Code }}
                </div>
                <div v-else class="flex items-center gap-2 text-slate-600 italic text-xs">
                  <span class="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                  ยังไม่ได้รับรหัส
                </div>
              </td>
              <td class="px-8 py-6">
                <div class="flex justify-center">
                  <button v-if="!person.IsApproved" @click="approveStaff(person.id)" class="group/btn relative flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-xs font-black transition-all shadow-lg shadow-emerald-900/20 active:scale-95">
                    <span>✅ อนุมัติพนักงาน</span>
                  </button>
                  <div v-else class="flex items-center gap-1.5 text-emerald-500/50 text-[10px] font-bold uppercase tracking-widest">
                    <span class="text-lg">✓</span> Verified Staff
                  </div>
                </div>
              </td>
              <td class="px-8 py-6 text-right">
                <button @click="deleteStaff(person.id)" class="inline-flex items-center justify-center w-10 h-10 bg-rose-500/5 hover:bg-rose-600 text-rose-500 hover:text-white rounded-2xl transition-all duration-300 border border-rose-500/10 active:scale-90">
                  <span class="text-lg">🗑️</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <Transition name="modal">
      <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
        <div class="bg-[#0b0f17] border border-white/10 w-full max-w-lg rounded-[3rem] shadow-2xl shadow-indigo-500/10 overflow-hidden">
          
          <div class="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-500/10 to-transparent">
            <div class="flex items-center gap-5">
              <div class="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-2xl border border-indigo-500/20">🛡️</div>
              <div>
                <h3 class="text-2xl font-black text-white uppercase tracking-tighter">Add New Staff</h3>
                <p class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Security & Access Protocol</p>
              </div>
            </div>
            <button @click="showModal = false" class="text-slate-500 hover:text-white transition-colors">✕</button>
          </div>

          <div class="p-10 space-y-6">
            <div class="grid grid-cols-1 gap-6">
              <div class="space-y-2">
                <label class="input-label">Full Name / ชื่อ-นามสกุล</label>
                <input v-model="form.Name" type="text" class="premium-input" placeholder="e.g. สมชาย ใจดี">
              </div>
              <div class="space-y-2">
                <label class="input-label">Username</label>
                <input v-model="form.Username" type="text" class="premium-input" placeholder="สำหรับการเข้าสู่ระบบ">
              </div>
              <div class="space-y-2">
                <label class="input-label">Password</label>
                <input v-model="form.Password" type="password" class="premium-input" placeholder="••••••••">
              </div>
              <div class="space-y-2">
                <label class="input-label">Phone Number / เบอร์โทรศัพท์</label>
                <input v-model="form.Phone" type="text" class="premium-input" placeholder="0xx-xxx-xxxx">
              </div>
            </div>
          </div>

          <div class="p-8 bg-black/20 border-t border-white/5 flex gap-4">
            <button @click="showModal = false" class="flex-1 py-4 text-xs font-black text-slate-500 uppercase hover:text-white transition-all">Cancel</button>
            <button @click="handleAddStaff" class="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl transition-all active:scale-95">
              Confirm Registration
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'
definePageMeta({ middleware: 'auth-admin' })

const { data: staffList, refresh } = await useFetch('/api/admin/staff')
const userCookie = useCookie('user_data')
const showModal = ref(false)
const form = ref({ Name: '', Username: '', Password: '', Phone: '' })

const handleLogout = async () => {
  if (!userCookie.value) return
  const result = await Swal.fire({
    title: 'คุณแน่ใจใช่ไหม?',
    text: "ต้องการออกจากระบบใช่หรือไม่?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    background: '#0b0f17', color: '#fff',
    borderRadius: '20px'
  })
  if (result.isConfirmed) {
    userCookie.value = null 
    window.location.href = '/'
  }
}

const handleAddStaff = async () => {
  if (!form.value.Name || !form.value.Username || !form.value.Password) {
    Swal.fire({ icon: 'error', title: 'กรุณากรอกข้อมูลให้ครบถ้วน', background: '#0b0f17', color: '#fff' })
    return
  }
  try {
    await $fetch('/api/admin/staff', { method: 'POST', body: form.value })
    showModal.value = false
    refresh()
    form.value = { Name: '', Username: '', Password: '', Phone: '' }
    Swal.fire({ icon: 'success', title: 'ลงทะเบียนแล้ว!', text: 'รอเจ้าของร้านอนุมัติ', background: '#0b0f17', color: '#fff' })
  } catch (e) {
    Swal.fire({ icon: 'error', title: 'Username ซ้ำ!', background: '#0b0f17', color: '#fff' })
  }
}

const approveStaff = async (id) => {
  const result = await Swal.fire({
    title: 'ยืนยันการอนุมัติ?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#059669',
    background: '#0b0f17', color: '#fff'
  })
  if (result.isConfirmed) {
    try {
      await $fetch('/api/admin/staff', { method: 'PATCH', body: { id, action: 'APPROVE' } })
      refresh()
      Swal.fire({ icon: 'success', title: 'อนุมัติเรียบร้อย!', background: '#0b0f17', color: '#fff', timer: 1500, showConfirmButton: false })
    } catch (e) {
      Swal.fire({ icon: 'error', title: 'เกิดข้อผิดพลาด', background: '#0b0f17', color: '#fff' })
    }
  }
}

const deleteStaff = async (id) => {
  const result = await Swal.fire({
    title: 'ลบสิทธิ์พนักงาน?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    background: '#0b0f17', color: '#fff'
  })
  if (result.isConfirmed) {
    await $fetch('/api/admin/staff', { method: 'DELETE', body: { id } })
    refresh()
  }
}
</script>

<style scoped>
.nav-link { 
  @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all; 
}
.nav-link.active { 
  @apply bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 font-black; 
}
.input-label {
  @apply block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1;
}
.premium-input {
  @apply w-full px-5 py-4 bg-black/40 border border-white/5 rounded-2xl outline-none text-white text-sm transition-all duration-300 focus:border-indigo-500/50 focus:bg-black/60 focus:ring-4 focus:ring-indigo-500/5;
}
.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.9) translateY(20px); }
</style>
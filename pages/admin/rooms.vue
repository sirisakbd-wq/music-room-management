<template>
  <div class="flex min-h-screen bg-[#05070a] text-slate-300 font-sans selection:bg-indigo-500/30">
    
 <aside class="w-72 bg-[#0b0f17] border-r border-white/5 flex flex-col sticky top-0 h-screen z-40">
      <div class="p-8 border-b border-white/5 text-center">
        <h2 class="text-2xl font-black text-white tracking-tighter">🎸 ADMIN PANEL</h2>
        <p class="text-[10px] text-emerald-500 font-bold tracking-[0.3em] mt-1 uppercase">Management System</p>
      </div>

      <nav class="flex-1 p-6 space-y-2">
        <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Main Menu</div>
        <NuxtLink to="/admin" class="nav-link">📊 แดชบอร์ดภาพรวม</NuxtLink>
        <NuxtLink to="/admin/managebooking" class="nav-link">📅 จัดการการจอง</NuxtLink>
        <NuxtLink to="/admin/rooms" class="nav-link active">🏠 จัดการห้องซ้อม</NuxtLink>
        <NuxtLink to="/admin/members" class="nav-link ">👥 จัดการข้อมูลสมาชิก</NuxtLink>
        
        <div v-if="userCookie?.role === 'OWNER'" class="pt-6">
          <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Owner Only</div>
          <NuxtLink to="/admin/staff" class="nav-link">🛡️ จัดการพนักงาน</NuxtLink>
          <NuxtLink to="/admin/constants" class="nav-link">⚙️ จัดการข้อมูลค่าคงที่</NuxtLink>
        </div>
      </nav>

      <div class="p-6 border-t border-white/5 bg-black/20">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20">
            {{ userCookie?.name?.charAt(0) }}
          </div>
          <div class="overflow-hidden">
            <p class="text-xs font-bold text-white truncate">{{ userCookie?.name }}</p>
            <p class="text-[9px] text-slate-500 uppercase">{{ userCookie?.role }}</p>
          </div>
        </div>
        <button @click="handleLogout" class="w-full py-2.5 rounded-xl bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white text-xs font-bold transition-all border border-rose-600/20 active:scale-95">
          ออกจากระบบ
        </button>
      </div>
    </aside>


    <main class="flex-1 p-10 overflow-y-auto">
      <div class="flex justify-between items-center mb-10">
        <div class="border-l-4 border-indigo-500 pl-6">
          <h1 class="text-3xl font-black text-white uppercase italic tracking-tighter">Room Management</h1>
          <p class="text-sm text-slate-500">จัดการรายชื่อห้องซ้อม ราคา และสถานะการเปิดใช้งาน</p>
        </div>
        <button @click="openModal(false)" class="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-indigo-900/20 flex items-center gap-3 active:scale-95">
          <span class="text-xl">+</span> เพิ่มห้องซ้อมใหม่
        </button>
      </div>

      <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <table class="w-full text-left border-collapse">
          <thead class="bg-white/[0.02] border-b border-white/5 text-slate-500 uppercase text-[11px] font-black tracking-[0.2em]">
            <tr>
              <th class="px-8 py-6">รูปห้อง</th>
              <th class="px-8 py-6">ชื่อห้อง / ประเภท</th>
              <th class="px-8 py-6">ราคาต่อชั่วโมง</th>
              <th class="px-8 py-6 text-center">สถานะ</th>
              <th class="px-8 py-6 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            <tr v-for="room in roomList" :key="room.Room_ID" class="hover:bg-white/[0.01] transition-all group">
              <td class="px-8 py-6">
                <div class="w-24 h-16 rounded-2xl overflow-hidden border border-white/10 shadow-inner bg-black">
                  <img :src="room.Room_Image || 'https://via.placeholder.com/150'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
              </td>
              <td class="px-8 py-6">
                <div class="flex flex-col">
                  <span class="font-bold text-white text-lg tracking-tight">{{ room.Room_Name }}</span>
                  <span class="text-[10px] text-indigo-400 font-black uppercase tracking-widest">{{ room.Room_Type }}</span>
                </div>
              </td>
              <td class="px-8 py-6">
                <span class="text-emerald-400 font-mono font-black text-lg">฿{{ room.Price_Hour.toLocaleString() }}</span>
              </td>
              <td class="px-8 py-6 text-center">
                <span :class="room.Status === 'Available' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'" 
                      class="px-4 py-1.5 rounded-full text-[10px] font-black border uppercase tracking-widest">
                  {{ room.Status }}
                </span>
              </td>
              <td class="px-8 py-6 text-right space-x-3">
                <button @click="openModal(true, room)" class="inline-flex items-center justify-center w-10 h-10 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all border border-white/5 hover:border-white/20">✏️</button>
                <button @click="handleDelete(room.Room_ID)" class="inline-flex items-center justify-center w-10 h-10 bg-rose-500/5 hover:bg-rose-600 text-rose-500 hover:text-white rounded-xl transition-all border border-rose-500/10 active:scale-90">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>

    <Transition name="modal">
      <div v-if="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
        <div class="bg-[#0b0f17] border border-white/10 w-full max-w-2xl rounded-[3rem] shadow-2xl shadow-indigo-500/10 overflow-hidden">
          
          <div class="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-500/10 to-transparent">
            <div class="flex items-center gap-5">
              <div class="w-14 h-14 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-2xl shadow-inner border border-indigo-500/20">
                {{ isEdit ? '✏️' : '🏠' }}
              </div>
              <div>
                <h3 class="text-2xl font-black text-white uppercase tracking-tighter">{{ isEdit ? 'Edit Studio Room' : 'Add New Studio' }}</h3>
                <p class="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Studio Management Protocol</p>
              </div>
            </div>
            <button @click="showModal = false" class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-all">✕</button>
          </div>

          <div class="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            
            <div class="space-y-3">
              <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Live Preview</span>
              <div class="w-full h-48 bg-black/40 rounded-[2rem] border border-dashed border-white/10 overflow-hidden relative flex items-center justify-center group">
                <img v-if="form.Room_Image" :src="form.Room_Image" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div v-else class="flex flex-col items-center gap-2 text-slate-600">
                  <span class="text-4xl italic font-black">NO IMAGE</span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="input-label">Studio Name</label>
                <input v-model="form.Room_Name" type="text" class="premium-input" placeholder="e.g. Studio A - Platinum">
              </div>
              <div class="space-y-2">
                <label class="input-label">Studio Type</label>
                <input v-model="form.Room_Type" type="text" class="premium-input" placeholder="e.g. Full Band Setup">
              </div>
              <div class="space-y-2">
                <label class="input-label">Price Per Hour (฿)</label>
                <input v-model="form.Price_Hour" type="number" class="premium-input" placeholder="0.00">
              </div>
              <div class="space-y-2">
                <label class="input-label">Current Status</label>
                <select v-model="form.Status" class="premium-input">
                  <option value="Available">✅ Available</option>
                  <option value="Maintenance">🛠️ Maintenance</option>
                </select>
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="input-label">Cover Image URL</label>
                <input v-model="form.Room_Image" type="text" class="premium-input" placeholder="https://images.unsplash.com/...">
              </div>
            </div>
          </div>

          <div class="p-8 bg-black/20 border-t border-white/5 flex gap-4">
            <button @click="showModal = false" class="flex-1 py-4 text-xs font-black text-slate-500 uppercase tracking-widest hover:text-white transition-all">Cancel</button>
            <button @click="saveRoom" class="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-900/40 transition-all active:scale-95">
              {{ isEdit ? 'Save Changes' : 'Confirm & Create' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'
const userCookie = useCookie('user_data')

const handleLogout = async () => {
  // ตรวจสอบว่ามี userCookie หรือไม่ก่อนทำรายการ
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
    background: '#0b0f17', // ปรับพื้นหลังให้เข้ากับธีม Admin (เดิมคุณใส่สีน้ำเงิน)
    color: '#fff',
    borderRadius: '20px'
  })

  if (result.isConfirmed) {
    // 2. ล้างข้อมูลใน Cookie
    userCookie.value = null 
    
    await Swal.fire({
      title: 'ออกจากระบบเรียบร้อย!',
      icon: 'success',
      background: '#0b0f17',
      color: '#fff',
      timer: 1500,
      showConfirmButton: false
    })
    
    // 3. ใช้ window.location เพื่อล้างสถานะทั้งหมดให้เคลียร์ที่สุด หรือ navigateTo
    window.location.href = '/'
  }
}
// State Management
const { data: roomList, refresh } = await useFetch('/api/admin/rooms')
const showModal = ref(false)
const isEdit = ref(false)
const form = ref({
  Room_ID: null,
  Room_Name: '',
  Room_Type: '',
  Price_Hour: 0,
  Room_Image: '',
  Status: 'Available'
})

// Logic: Open Modal for Add or Edit
const openModal = (editMode, roomData = null) => {
  isEdit.value = editMode
  if (editMode && roomData) {
    form.value = { ...roomData }
  } else {
    form.value = { Room_ID: null, Room_Name: '', Room_Type: '', Price_Hour: 0, Room_Image: '', Status: 'Available' }
  }
  showModal.value = true
}

// Logic: Save Data (POST or PATCH)
const saveRoom = async () => {
  if (!form.value.Room_Name || !form.value.Price_Hour) {
    Swal.fire({ icon: 'error', title: 'ข้อมูลไม่ครบถ้วน', text: 'กรุณากรอกชื่อห้องและราคา', background: '#0b0f17', color: '#fff' })
    return
  }

  try {
    const method = isEdit.value ? 'PATCH' : 'POST'
    await $fetch('/api/admin/rooms', {
      method: method,
      body: form.value
    })

    showModal.value = false
    refresh()
    Swal.fire({ icon: 'success', title: isEdit.value ? 'อัปเดตข้อมูลแล้ว' : 'เพิ่มห้องซ้อมแล้ว', background: '#0b0f17', color: '#fff', timer: 1500, showConfirmButton: false })
  } catch (e) {
    Swal.fire({ icon: 'error', title: 'เกิดข้อผิดพลาด', text: 'โปรดลองอีกครั้ง', background: '#0b0f17', color: '#fff' })
  }
}

// Logic: Delete Room
const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: 'ยืนยันการลบห้อง?',
    text: "ข้อมูลการจองที่เกี่ยวข้องอาจได้รับผลกระทบ",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    confirmButtonText: 'ลบข้อมูล',
    background: '#0b0f17',
    color: '#fff'
  })

  if (result.isConfirmed) {
    await $fetch('/api/admin/rooms', { method: 'DELETE', body: { Room_ID: id } })
    refresh()
  }
}
</script>

<style scoped>
/* Navigation Styles */
.nav-link { 
  @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all; 
}
.nav-link.active { 
  @apply bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 font-black; 
}

/* Premium Form Elements */
.input-label {
  @apply block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1;
}
.premium-input {
  @apply w-full px-5 py-4 bg-black/40 border border-white/5 rounded-2xl outline-none text-white text-sm transition-all duration-300 placeholder:text-slate-800 focus:border-indigo-500/50 focus:bg-black/60 focus:ring-4 focus:ring-indigo-500/5;
}

/* Modal Animation */
.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.9) translateY(20px); }

/* Custom Scrollbar for Modal */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
</style>
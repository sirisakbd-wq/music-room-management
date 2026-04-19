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
        <NuxtLink to="/admin/managebooking" class="nav-link">📅 จัดการการจอง</NuxtLink>
        <NuxtLink to="/admin/rooms" class="nav-link">🏠 จัดการห้องซ้อม</NuxtLink>
        <NuxtLink to="/admin/members" class="nav-link">👥 จัดการข้อมูลสมาชิก</NuxtLink>
        
        <div v-if="userCookie?.role === 'OWNER'" class="pt-6">
          <div class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2">Owner Only</div>
          <NuxtLink to="/admin/staff" class="nav-link">🛡️ จัดการพนักงาน</NuxtLink>
          <NuxtLink to="/admin/constants" class="nav-link active">⚙️ จัดการข้อมูลค่าคงที่</NuxtLink>
        </div>
      </nav>

      <div class="p-6 border-t border-white/5 bg-black/20">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg">
            {{ userCookie?.name?.charAt(0) }}
          </div>
          <div class="overflow-hidden text-left">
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
      <div v-if="config" class="max-w-4xl mx-auto">
        <div class="mb-10 border-l-4 border-emerald-500 pl-6 text-left">
          <h1 class="text-3xl font-black text-white uppercase italic tracking-tighter">Shop Configuration</h1>
          <p class="text-sm text-slate-500">ตั้งค่าข้อมูลพื้นฐานและข้อมูลทางการเงินของสตูดิโอ</p>
        </div>

        <form @submit.prevent="saveConfig" class="space-y-8">
          <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl text-left">
            <h2 class="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span class="text-emerald-500">●</span> ข้อมูลทั่วไปของร้าน
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase ml-1">ชื่อร้าน (Shop Name)</label>
                <input v-model="config.shopName" type="text" class="admin-input" placeholder="ระบุชื่อร้าน">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase ml-1">เบอร์โทรศัพท์ติดต่อ</label>
                <input v-model="config.phoneNumber" type="text" class="admin-input" placeholder="08x-xxx-xxxx">
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-xs font-bold text-slate-500 uppercase ml-1">ที่อยู่ร้าน (Address)</label>
                <textarea v-model="config.address" rows="3" class="admin-input py-4" placeholder="ระบุที่ตั้ง..."></textarea>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2 bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl text-left relative overflow-hidden">
              <h2 class="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span class="text-blue-500">●</span> บัญชีธนาคาร
              </h2>
              <div class="space-y-6">
                <div class="space-y-2">
                  <label class="text-xs font-bold text-slate-500 uppercase ml-1">ธนาคาร</label>
                  <input v-model="config.bankName" type="text" class="admin-input" placeholder="เช่น กสิกรไทย">
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label class="text-xs font-bold text-slate-500 uppercase ml-1">ชื่อบัญชี</label>
                    <input v-model="config.accountName" type="text" class="admin-input" placeholder="ชื่อ-นามสกุล">
                  </div>
                  <div class="space-y-2">
                    <label class="text-xs font-bold text-slate-500 uppercase ml-1">เลขบัญชี</label>
                    <input v-model="config.accountNumber" type="text" class="admin-input" placeholder="xxx-x-xxxxx-x">
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl text-center">
              <label class="text-xs font-black text-indigo-400 uppercase tracking-widest block mb-4">Payment QR Code</label>
              <div class="relative group cursor-pointer" @click="$refs.fileInput.click()">
                <div class="w-full aspect-square bg-black/40 rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-indigo-500/50">
                  <img v-if="config.qrCodeImage" :src="config.qrCodeImage" class="w-full h-full object-contain p-2" />
                  <div v-else class="text-slate-600">
                    <span class="text-4xl">📸</span>
                    <p class="text-[10px] mt-2 font-bold uppercase">Click to upload</p>
                  </div>
                </div>
                <input type="file" ref="fileInput" class="hidden" @change="handleFileUpload" accept="image/*" />
              </div>
              <p class="text-[9px] text-slate-500 mt-4 italic">* แนะนำรูปทรงจัตุรัสเพื่อให้สแกนง่าย</p>
            </div>
          </div>

          <div class="flex justify-end gap-4">
            <button type="button" @click="refreshData" class="px-8 py-4 rounded-2xl font-bold text-slate-400 hover:text-white transition-all">
              คืนค่าเดิม
            </button>
            <button type="submit" :disabled="isSaving" class="bg-emerald-600 hover:bg-emerald-500 text-white px-12 py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-900/20 transition-all active:scale-95 flex items-center gap-3">
              <span v-if="isSaving" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              {{ isSaving ? 'กำลังบันทึก...' : 'บันทึกข้อมูลทั้งหมด' }}
            </button>
          </div>
        </form>
      </div>
      <div v-else class="flex flex-col items-center justify-center h-full space-y-4">
         <div class="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
         <p class="text-slate-500 font-bold animate-pulse">กำลังโหลดข้อมูลระบบ...</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'

definePageMeta({ middleware: 'auth-admin' })

const userCookie = useCookie('user_data')
const isSaving = ref(false)

// 1. ดึงข้อมูล Config พร้อมกำหนดค่าเริ่มต้นป้องกัน Error
const { data: config, refresh } = await useFetch('/api/admin/shop-config')

const refreshData = () => {
  refresh()
}

// 2. ฟังก์ชันจัดการการอัปโหลดรูปภาพ (Base64)
const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    config.value.qrCodeImage = e.target.result // บันทึกลงในตัวแปร config ฟิลด์ qrCodeImage
  }
  reader.readAsDataURL(file)
}

// 3. ฟังก์ชันบันทึกข้อมูล (ใช้ POST/PATCH ตามที่คุณตั้งค่าไว้ใน API)
const saveConfig = async () => {
  isSaving.value = true
  try {
    await $fetch('/api/admin/shop-config', {
      method: 'POST', // หรือ 'PATCH' ตามที่ server รับ
      body: {
        shopName: config.value.shopName,
        address: config.value.address,
        phoneNumber: config.value.phoneNumber,
        bankName: config.value.bankName,
        accountName: config.value.accountName,
        accountNumber: config.value.accountNumber,
        qrCodeImage: config.value.qrCodeImage // ส่งรูป QR ไปด้วย
      }
    })
    
    await Swal.fire({
      icon: 'success',
      title: 'บันทึกสำเร็จ!',
      text: 'ข้อมูลค่าคงที่และ QR Code ถูกอัปเดตเรียบร้อยแล้ว',
      background: '#0b0f17',
      color: '#fff',
      timer: 2000,
      showConfirmButton: false
    })
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'บันทึกไม่สำเร็จ',
      text: error.data?.statusMessage || 'กรุณาลองใหม่อีกครั้ง',
      background: '#0b0f17',
      color: '#fff'
    })
  } finally {
    isSaving.value = false
  }
}

const handleLogout = async () => {
  const result = await Swal.fire({
    title: 'Logout?',
    text: "คุณต้องการออกจากระบบจัดการใช่หรือไม่?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e11d48',
    background: '#0b172a',
    color: '#fff'
  })
  if (result.isConfirmed) {
    userCookie.value = null
    navigateTo('/')
  }
}
</script>

<style scoped>
.admin-input {
  @apply w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-slate-700 text-white;
}
.nav-link {
  @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all;
}
.nav-link.active {
  @apply bg-emerald-600/10 text-emerald-400 border border-emerald-600/20 font-black;
}
</style>
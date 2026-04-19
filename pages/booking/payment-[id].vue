<template>
  <div class="min-h-screen bg-slate-950 text-slate-300 font-sans pb-20">
    <header class="p-6 border-b border-white/5 bg-[#0b0f17]/80 backdrop-blur-xl sticky top-0 z-50">
      <div class="container mx-auto flex justify-between items-center">
        <NuxtLink to="/" class="text-xl font-black text-white tracking-tighter uppercase group flex items-center gap-2">
          <span class="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm shadow-lg group-hover:scale-110 transition-transform">🎸</span>
          MusicRoom
        </NuxtLink>
        <span class="text-[10px] font-black text-blue-500 uppercase tracking-widest bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20">Payment Gateway</span>
      </div>
    </header>

    <main class="container mx-auto max-w-4xl px-6 mt-12">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        <div class="space-y-6">
          <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
            <h2 class="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter">Booking Summary</h2>
            <div class="space-y-4 relative z-10">
              <div class="flex justify-between py-3 border-b border-white/5 text-sm">
                <span class="text-slate-500 uppercase font-black tracking-widest text-[10px]">Studio Room</span>
                <span class="text-white font-bold">{{ booking?.room?.Room_Name || 'กำลังโหลดข้อมูล...' }}</span>
              </div>
              <div class="flex justify-between py-3 border-b border-white/5 text-sm">
                <span class="text-slate-500 uppercase font-black tracking-widest text-[10px]">Date</span>
                <span class="text-white font-mono">{{ booking ? formatDateThai(booking.Start_Time) : '-' }}</span>
              </div>
              <div class="flex justify-between py-3 border-b border-white/5 text-sm">
                <span class="text-slate-500 uppercase font-black tracking-widest text-[10px]">Time Range</span>
                <span class="text-white font-mono">
                  {{ booking ? formatTimeOnly(booking.Start_Time) : '-' }} - {{ booking ? formatTimeOnly(booking.End_Time) : '-' }} น.
                </span>
              </div>
              <div class="flex justify-between py-3 border-b border-white/5 text-sm">
                <span class="text-slate-500 uppercase font-black tracking-widest text-[10px]">Duration</span>
                <span class="text-white font-bold">{{ booking?.Duration_Hour || 0 }} ชั่วโมง</span>
              </div>
              <div class="pt-6 flex justify-between items-center">
                <span class="text-emerald-500 uppercase font-black tracking-[0.2em] text-xs italic">Total Amount</span>
                <span class="text-4xl font-black text-white tracking-tighter">฿{{ totalPrice.toLocaleString() }}</span>
              </div>
            </div>
            <div class="absolute -right-4 -bottom-4 opacity-[0.02] text-7xl font-black italic uppercase pointer-events-none group-hover:opacity-[0.05] transition-opacity">INFO</div>
          </div>

          <div class="bg-indigo-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl flex flex-col md:flex-row gap-6 items-center">
             <div class="relative z-10 flex-1 text-left">
                <p class="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-80">Transfer to / โอนเงินไปที่</p>
                <h3 class="text-xl font-black mb-1 italic tracking-tight">{{ shopInfo?.bankName || 'ธนาคารกสิกรไทย' }}</h3>
                <p class="text-3xl font-mono font-black tracking-tighter mb-4">{{ shopInfo?.accountNumber || '000-0-00000-0' }}</p>
                <p class="text-sm font-bold opacity-90 italic">ชื่อบัญชี: {{ shopInfo?.accountName || 'บจก. มิวสิค สตูดิโอ' }}</p>
             </div>
             <div class="relative z-10 w-32 h-32 bg-white p-2 rounded-2xl shadow-xl flex-shrink-0">
                <img v-if="shopInfo?.qrCodeImage" :src="shopInfo.qrCodeImage" class="w-full h-full object-contain" />
                <img v-else :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${shopInfo?.accountNumber || '0000000000'}`" class="w-full h-full object-contain opacity-40" />
             </div>
             <span class="absolute -bottom-6 -right-6 text-white/10 text-8xl font-black rotate-12 select-none">BANK</span>
          </div>
        </div>

        <div class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl">
          <h2 class="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter text-left">Confirm Payment</h2>
          <div class="space-y-8">
            <div class="relative group text-left">
              <label class="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">Upload Transfer Slip / แนบหลักฐาน</label>
              <div @click="$refs.fileInput.click()" 
                class="w-full h-96 bg-black/40 border-2 border-dashed border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-black/60 transition-all overflow-hidden relative">
                <img v-if="previewUrl" :src="previewUrl" class="w-full h-full object-cover" />
                <div v-else class="text-center p-6">
                  <div class="text-5xl mb-4">📄</div>
                  <p class="text-sm font-bold text-slate-400">คลิกเพื่อเลือกรูปภาพสลิป</p>
                </div>
              </div>
              <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleFileChange" />
            </div>

            <button @click="submitPayment" :disabled="!selectedFile || loading"
              class="w-full py-5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-[1.8rem] font-black text-sm uppercase tracking-[0.2em] shadow-xl transition-all flex justify-center items-center gap-3">
              <span v-if="loading" class="animate-spin text-xl">🌀</span>
              {{ loading ? 'Processing...' : 'Submit Payment' }}
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'

const route = useRoute()
const bookingId = route.params.id // ID จาก URL เช่น /payment/7
const loading = ref(false)
const selectedFile = ref(null)
const previewUrl = ref(null)

/** * 1. แก้ไข Path ให้ตรงกับโครงสร้าง server/api/bookings/[id].get.ts
 * และ server/api/admin/shop-config.ts
 */
const { data: booking } = await useFetch(`/api/bookings/${bookingId}`)
const { data: shopInfo } = await useFetch('/api/admin/shop-info')

// ✅ คำนวณราคา (ตรวจสอบชื่อฟิลด์ให้ตรงกับ Prisma ของคุณ)
const totalPrice = computed(() => {
  if (!booking.value || !booking.value.room) return 0
  return booking.value.room.Price_Hour * booking.value.Duration_Hour
})

// ✅ ฟังก์ชันจัดรูปแบบเวลา (เพิ่ม UTC เพื่อป้องกันเวลาเพี้ยน)
const formatDateThai = (d) => d ? new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'
const formatTimeOnly = (d) => d ? new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' }) : '-'

const handleFileChange = (e) => {
  const file = e.target.files[0]
  if (file) {
    selectedFile.value = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

/** * 2. แก้ไขการส่งข้อมูลไปยัง server/api/payments/index.post.ts
 */
const submitPayment = async () => {
  if (!selectedFile.value) return
  loading.value = true
  try {
    const formData = new FormData()
    formData.append('file', selectedFile.value)
    formData.append('Booking_ID', bookingId)

    // เรียกไปยังโฟลเดอร์ payments ที่คุณสร้างใหม่
    await $fetch('/api/payments', { 
      method: 'POST', 
      body: formData 
    })

    await Swal.fire({
      title: 'แจ้งชำระเงินสำเร็จ!',
      text: 'เจ้าหน้าที่จะตรวจสอบยอดเงินของคุณโดยเร็วที่สุด',
      icon: 'success',
      background: '#0b0f17',
      color: '#fff',
      confirmButtonColor: '#4f46e5'
    })
    
    // เปลี่ยนไปหน้าประวัติการจองที่ Path ใหม่
    navigateTo('/my-bookings') 
  } catch (error) {
    Swal.fire({ 
      icon: 'error', 
      title: 'เกิดข้อผิดพลาด', 
      text: error.data?.message || 'ไม่สามารถส่งข้อมูลได้',
      background: '#0b0f17', 
      color: '#fff' 
    })
  } finally {
    loading.value = false
  }
}
</script>
<template>
  <Transition name="modal">
    <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
      <div class="bg-[#0b0f17] border border-white/10 w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden shadow-indigo-500/10">
        
        <div class="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-500/10 to-transparent">
          <div class="flex items-center gap-5">
            <div class="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/20">📅</div>
            <div class="text-left">
              <h3 class="text-2xl font-black text-white uppercase italic tracking-tighter">จองห้องวันและเวลา</h3>
              <p class="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">{{ room?.Room_Name }}</p>
            </div>
          </div>
          <button @click="$emit('update:modelValue', false)" class="text-slate-500 hover:text-white transition-all text-xl">✕</button>
        </div>

        <div class="p-8 space-y-6">
          <div class="space-y-2 text-left">
            <label class="input-label">📅 เลือกวันที่ต้องการจอง</label>
            <div class="relative group">
              <input 
                v-model="form.date" 
                type="date" 
                class="premium-input appearance-none" 
                :min="today"
                @change="fetchOccupiedSlots"
              >
              <div class="absolute right-12 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-400 font-bold text-xs">
                {{ thaiDateDisplay }}
              </div>
            </div>
          </div>

          <div class="p-5 bg-rose-500/5 border border-rose-500/10 rounded-2xl">
            <p class="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-3 italic">🚫 เวลาที่ถูกจองแล้วในวันนี้</p>
            <div class="flex flex-wrap gap-2">
              <template v-if="occupiedSlots.length > 0">
                <span v-for="slot in occupiedSlots" :key="slot.Booking_ID" class="px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-lg text-[11px] font-black text-rose-300">
                  {{ formatThaiTime(slot.Start_Time) }} - {{ formatThaiTime(slot.End_Time) }} น.
                </span>
              </template>
              <p v-else class="text-[11px] text-slate-500 italic">ว่างทุกช่วงเวลา สามารถเลือกจองได้เลย</p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-6 text-left">
            <div class="space-y-2">
              <label class="input-label">⏰ เวลาเข้าห้องซ้อม (น.)</label>
              <input v-model="form.time" type="time" class="premium-input">
            </div>
            <div class="space-y-2">
              <label class="input-label">⏳ จำนวนชั่วโมง</label>
              <input v-model="form.duration" type="number" min="1" max="12" class="premium-input">
            </div>
          </div>

          <div v-if="form.time && form.duration" 
            class="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-[2rem] flex items-center justify-between animate-pulse-subtle">
            <div class="text-left">
              <p class="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-1">เวลาเข้าใช้งานจริง</p>
              <p class="text-xl font-black text-white italic tracking-tight">
                {{ form.time }} น. <span class="text-emerald-500 mx-2">➞</span> {{ endTimeDisplay }} น.
              </p>
            </div>
            <div class="text-right border-l border-white/10 pl-6">
              <p class="text-[10px] font-black text-slate-500 uppercase mb-1">ราคารวม</p>
              <p class="text-2xl font-black text-white italic">฿{{ (form.duration * (room?.Price_Hour || 0)).toLocaleString() }}</p>
            </div>
          </div>

          <button @click="handleConfirm" 
            class="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-[1.8rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-900/40 transition-all active:scale-95">
            ยืนยันการจองห้องซ้อม
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import Swal from 'sweetalert2'

const props = defineProps(['modelValue', 'room'])
const emit = defineEmits(['update:modelValue', 'confirm'])

const userCookie = useCookie('user_data')
const occupiedSlots = ref([])
const today = new Date().toISOString().split('T')[0]
const form = ref({ date: today, time: '', duration: 1 })

/**
 * 1. ดึงข้อมูลช่วงเวลาที่ถูกจองแล้ว
 * แก้ไข Path ตามโครงสร้าง: server/api/admin/bookings/check.get.ts
 */
const fetchOccupiedSlots = async () => {
  if (!props.room?.Room_ID) return
  try {
    const data = await $fetch('/api/bookings/check', {
      query: { 
        roomId: props.room.Room_ID, 
        date: form.value.date 
      }
    })
    occupiedSlots.value = data
  } catch (e) {
    console.error("Fetch slots error:", e)
  }
}

/**
 * 2. บันทึกข้อมูลการจอง
 * แก้ไข Path ตามโครงสร้าง: server/api/admin/bookings/index.post.ts
 */
const handleConfirm = async () => {
  if (!form.value.time) {
    return Swal.fire({
      icon: 'warning',
      title: 'กรุณาระบุเวลา',
      text: 'โปรดเลือกเวลาที่ต้องการเข้าซ้อม',
      background: '#0b0f17',
      color: '#fff'
    })
  }
  
  try {
    const payload = {
      memberId: userCookie.value?.Member_ID || userCookie.value?.id,
      roomId: props.room.Room_ID,
      date: form.value.date,
      time: form.value.time,
      duration: form.value.duration
    }

    await $fetch('/api/admin/bookings', {
      method: 'POST',
      body: payload
    })

    await Swal.fire({
      icon: 'success',
      title: 'จองห้องสำเร็จ',
      text: 'ระบบได้รับข้อมูลการจองของคุณแล้ว',
      background: '#0b0f17',
      color: '#fff',
      timer: 2000,
      showConfirmButton: false
    })

    emit('confirm', payload)
    emit('update:modelValue', false)
  } catch (e) {
    Swal.fire({
      icon: 'error',
      title: 'จองไม่สำเร็จ',
      text: e.data?.message || 'เวลานี้อาจถูกจองไปแล้ว กรุณาเลือกเวลาอื่น',
      background: '#0b0f17',
      color: '#fff'
    })
  }
}

// --- Computed & Helpers ---

const endTimeDisplay = computed(() => {
  if (!form.value.time || !form.value.duration) return ''
  const [h, m] = form.value.time.split(':').map(Number)
  let endH = h + parseInt(form.value.duration)
  if (endH >= 24) endH -= 24
  return `${endH.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
})

const thaiDateDisplay = computed(() => {
  if (!form.value.date) return ''
  return new Date(form.value.date).toLocaleDateString('th-TH', { 
    day: 'numeric', month: 'short', year: 'numeric' 
  })
})

const formatThaiTime = (d) => {
  if (!d) return '--:--'
  return new Date(d).toLocaleTimeString('th-TH', { 
    hour: '2-digit', 
    minute: '2-digit', 
    hour12: false,
    timeZone: 'UTC' // ปรับตาม Format ที่ Database ส่งมา
  })
}

// เมื่อ Modal เปิด ให้โหลดข้อมูลทันที
watch(() => props.modelValue, (val) => { 
  if(val) {
    form.value.date = today
    fetchOccupiedSlots()
  }
})
</script>

<style scoped>
.input-label { @apply block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1; }
.premium-input { 
  @apply w-full px-6 py-4 bg-black/40 border border-white/10 rounded-2xl outline-none text-white font-bold text-sm transition-all focus:border-indigo-500 focus:bg-black; 
}

input[type="date"]::-webkit-calendar-picker-indicator,
input[type="time"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
    opacity: 0.6;
    cursor: pointer;
    transform: scale(1.2);
}

.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95) translateY(10px); }

@keyframes pulse-subtle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.85; }
}
.animate-pulse-subtle { animation: pulse-subtle 3s infinite; }
</style>
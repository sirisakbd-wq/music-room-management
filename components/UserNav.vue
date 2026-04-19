<template>
  <div class="relative inline-block text-left" ref="dropdownRef">
    
    <button 
      @click.stop="isDropdownOpen = !isDropdownOpen" 
      class="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-5 py-2.5 rounded-2xl transition-all active:scale-95 shadow-lg group"
    >
      <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-sm shadow-xl shadow-indigo-500/20 font-black text-white group-hover:scale-105 transition-transform">
        {{ userCookie?.name?.charAt(0).toUpperCase() || 'U' }}
      </div>
      
      <div class="hidden md:flex flex-col items-start leading-tight">
        <span class="text-white font-black text-xs tracking-tight">คุณ {{ userCookie?.name }}</span>
        <span class="text-[9px] uppercase tracking-[0.2em] text-indigo-400 font-black">{{ userCookie?.role }}</span>
      </div>

      <span class="text-slate-500 text-[10px] ml-1 transition-transform duration-300" :class="{ 'rotate-180 text-white': isDropdownOpen }">
        ▼
      </span>
    </button>

    <Transition name="fade-slide">
      <div 
        v-if="isDropdownOpen" 
        class="absolute right-0 mt-4 w-64 bg-[#0b0f17]/95 border border-white/10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[100] overflow-hidden backdrop-blur-2xl ring-1 ring-white/5"
      >
        <div class="p-6 border-b border-white/5 bg-gradient-to-br from-indigo-500/10 to-transparent">
          <p class="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] italic mb-1">Account Menu</p>
          <p class="text-white font-bold text-sm truncate">{{ userCookie?.email || 'Authenticated User' }}</p>
        </div>

        <div class="p-3 space-y-1">
          <NuxtLink 
            to="/my-bookings" 
            @click="isDropdownOpen = false"
            class="flex items-center gap-4 w-full px-5 py-4 text-xs font-bold text-slate-300 hover:bg-indigo-600 hover:text-white rounded-2xl transition-all group"
          >
            <span class="text-xl group-hover:scale-125 transition-transform">📅</span> 
            <div class="flex flex-col items-start">
                <span class="tracking-tight">รายการจองของฉัน</span>
                <span class="text-[9px] font-medium opacity-50 uppercase tracking-widest">Manage & Payment</span>
            </div>
          </NuxtLink>
          
          <div class="h-px bg-white/5 mx-4 my-2"></div>

          <button 
            @click="handleLogoutClick"
            class="flex items-center gap-4 w-full px-5 py-4 text-xs font-bold text-rose-500 hover:bg-rose-500/10 rounded-2xl transition-all text-left group"
          >
            <span class="text-xl group-hover:translate-x-1 transition-transform">🚪</span> 
            <span class="tracking-tight uppercase">ออกจากระบบ</span>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  userCookie: Object
  // ลบ displayPoints ออกแล้ว
})

const emit = defineEmits(['logout'])
const isDropdownOpen = ref(false)
const dropdownRef = ref(null)

// ปิด Dropdown เมื่อคลิกที่อื่นบนหน้าจอ
const handleGlobalClick = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isDropdownOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('click', handleGlobalClick)
})

onUnmounted(() => {
  window.removeEventListener('click', handleGlobalClick)
})

const handleLogoutClick = () => {
  isDropdownOpen.value = false
  emit('logout')
}
</script>

<style scoped>
.fade-slide-enter-active, .fade-slide-leave-active { 
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); 
}
.fade-slide-enter-from, .fade-slide-leave-to { 
  opacity: 0; 
  transform: translateY(-15px) scale(0.95); 
}
</style>
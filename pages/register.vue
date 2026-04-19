<template>
  <div class="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden text-white font-sans">
    
    <div class="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop" 
        class="w-full h-full object-cover opacity-20 scale-110 blur-[1px]"
      />
      <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]"></div>
    </div>

    <div class="relative z-10 w-full max-w-[600px] my-8">
      <div class="bg-slate-900/40 backdrop-blur-3xl border border-white/10 p-8 md:p-12 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
        
        <div class="text-center mb-10">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-2xl mb-4 ring-1 ring-emerald-500/50">
            <span class="text-3xl">🤘</span>
          </div>
          <h1 class="text-4xl font-black text-white mb-2 tracking-tight">Become a Member</h1>
          <p class="text-emerald-400/80 font-medium tracking-wide">ร่วมเป็นส่วนหนึ่งกับสตูดิโอของเรา</p>
        </div>

        <form @submit.prevent="handleRegister" class="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
          
          <div class="md:col-span-2">
            <h2 class="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-4 flex items-center gap-2">
              <span class="w-8 h-[1px] bg-emerald-500/30"></span> Account Details
            </h2>
          </div>

          <div class="md:col-span-2 space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Username</label>
            <input v-model="form.username" type="text" class="input-field" placeholder="ตั้งชื่อผู้ใช้งาน" required>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Password</label>
            <input v-model="form.password" type="password" class="input-field" placeholder="••••••••" required>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Confirm Password</label>
            <input v-model="confirmPassword" type="password" class="input-field" placeholder="••••••••" required>
          </div>

          <div class="md:col-span-2 mt-4">
            <h2 class="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 mb-4 flex items-center gap-2">
              <span class="w-8 h-[1px] bg-emerald-500/30"></span> Personal Details
            </h2>
          </div>

          <div class="md:col-span-2 space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Full Name</label>
            <input v-model="form.name" type="text" class="input-field" placeholder="ชื่อ - นามสกุลจริง" required>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Email Address</label>
            <input v-model="form.email" type="email" class="input-field" placeholder="rockstar@email.com" required>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-bold text-slate-400 ml-1">Phone Number</label>
            <input v-model="form.phone" type="tel" class="input-field" placeholder="08x-xxx-xxxx" required>
          </div>

          <button 
            type="submit" 
            :disabled="isLoading"
            class="md:col-span-2 w-full mt-8 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-900/20 transition-all active:scale-[0.98] disabled:opacity-50 flex justify-center items-center gap-3 group"
          >
            <span v-if="isLoading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            <span class="group-hover:tracking-widest transition-all">START JAMMING</span>
          </button>
        </form>

        <div class="mt-10 text-center border-t border-white/5 pt-8">
          <p class="text-slate-500 text-sm">
            เป็นสมาชิกอยู่แล้วใช่ไหม? 
            <NuxtLink to="/login" class="text-emerald-400 font-black hover:text-emerald-300 transition-colors ml-2 uppercase tracking-tighter">เข้าสู่ระบบเลย</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.input-field {
  @apply w-full px-5 py-4 bg-slate-800/40 border border-white/5 rounded-2xl focus:ring-2 focus:ring-emerald-500/40 focus:bg-slate-800/80 outline-none transition-all placeholder-slate-600 text-white text-sm shadow-inner;
}
</style>

<script setup>
import Swal from 'sweetalert2'

const form = ref({
  username: '',
  password: '',
  name: '',
  email: '',
  phone: ''
})
const confirmPassword = ref('')
const isLoading = ref(false)

const handleRegister = async () => {
  if (form.value.password !== confirmPassword.value) {
    Swal.fire({ icon: 'error', title: 'รหัสผ่านไม่ตรงกัน', text: 'กรุณาตรวจสอบการยืนยันรหัสผ่านอีกครั้ง', background: '#0f172a', color: '#fff' })
    return
  }

  isLoading.value = true
  try {
    await $fetch('/api/register', {
      method: 'POST',
      body: form.value
    })

    await Swal.fire({
      icon: 'success',
      title: 'สมัครสมาชิกสำเร็จ!',
      text: 'คุณสามารถเข้าสู่ระบบได้ทันที',
      background: '#0f172a',
      color: '#fff',
      timer: 2000,
      showConfirmButton: false
    })

    navigateTo('/login')
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'สมัครสมาชิกไม่สำเร็จ',
      text: error.data?.statusMessage || 'เกิดข้อผิดพลาดบางอย่าง',
      background: '#0f172a',
      color: '#fff'
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.input-style {
  @apply w-full px-5 py-3 bg-slate-800/50 border border-white/5 rounded-xl focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-slate-600 text-white;
}
</style>
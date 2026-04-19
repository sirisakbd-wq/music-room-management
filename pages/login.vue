<template>
  <div class="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden text-white font-sans">
    
    <div class="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1514320298324-a4a27858ad32?q=80&w=2070&auto=format&fit=crop" 
        alt="Music Studio Login Background"
        class="w-full h-full object-cover scale-110 object-center transition-transform duration-[10s] animate-subtle-zoom"
      />
      <div class="absolute inset-0 bg-slate-950/40"></div>
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_100%)]"></div>
    </div>

    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] z-0"></div>

    <div class="relative z-10 w-full max-w-[440px]">
      <div class="bg-slate-900/40 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)]">
        
        <div class="text-center mb-10">
          <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-3xl rotate-12 shadow-2xl mb-6 group hover:rotate-0 transition-transform duration-500">
             <span class="text-4xl -rotate-12 group-hover:rotate-0 transition-transform">🎸</span>
          </div>
          <h1 class="text-4xl font-black text-white mb-3 tracking-tight">Welcome Back</h1>
          <p class="text-slate-400 font-medium">เข้าสู่ระบบเพื่อจัดการความมันส์</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Username</label>
            <div class="relative group">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors">👤</span>
              <input 
                v-model="form.username" 
                type="text" 
                class="w-full pl-12 pr-5 py-4 bg-slate-800/50 border border-white/5 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all placeholder-slate-600" 
                placeholder="ชื่อผู้ใช้งานของคุณ" 
                required
              >
            </div>
          </div>
          
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Password</label>
            <div class="relative group">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors">🔑</span>
              <input 
                v-model="form.password" 
                type="password" 
                class="w-full pl-12 pr-5 py-4 bg-slate-800/50 border border-white/5 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all placeholder-slate-600" 
                placeholder="••••••••" 
                required
              >
            </div>
          </div>

          <button 
            type="submit" 
            :disabled="isLoading"
            class="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-900/20 transition-all active:scale-[0.97] disabled:opacity-50 flex justify-center items-center gap-3"
          >
            <span v-if="isLoading" class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            {{ isLoading ? 'Checking...' : 'LET\'S ROCK' }}
          </button>
        </form>
        
        <div class="mt-10 text-center">
          <p class="text-slate-500 text-sm">
            ยังไม่มีบัญชีสมาชิก? 
            <NuxtLink to="/register" class="text-blue-400 font-bold hover:text-blue-300 transition-colors ml-1">สมัครได้ที่นี่</NuxtLink>
          </p>
        </div>
      </div>

      <div class="mt-8 flex justify-center">
        <div class="px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/5 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
           {{ shopInfo?.shopName || 'MusicRoom Studio' }} • Premium Practice Room
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'

const userCookie = useCookie('user_data', { maxAge: 60 * 60 * 24 })
const form = ref({ username: '', password: '' })
const isLoading = ref(false)

const handleLogin = async () => {
  isLoading.value = true
  try {
    const data = await $fetch('/api/login', {
      method: 'POST',
      body: form.value
    })

    userCookie.value = data // บันทึกข้อมูลลง Cookie

    await Swal.fire({
      title: 'เข้าสู่ระบบสำเร็จ!',
      text: `ยินดีต้อนรับคุณ ${data.name}`,
      icon: 'success',
      timer: 1500,
      showConfirmButton: false
    })

    // แยกเส้นทางตามบทบาท
    if (data.role === 'OWNER' || data.role === 'STAFF') {
      await navigateTo('/admin')
    } else {
      await navigateTo('/')
    }
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'ล้มเหลว',
      text: error.data?.statusMessage || 'Username หรือ Password ไม่ถูกต้อง'
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
@keyframes subtle-zoom {
  0% { transform: scale(1.05); }
  100% { transform: scale(1.15); }
}
.animate-subtle-zoom {
  animation: subtle-zoom 20s infinite alternate ease-in-out;
}
/* Custom keyframes for slow bounce animation */
@keyframes bounce-slow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.animate-bounce-slow {
  animation: bounce-slow 2s infinite ease-in-out;
}
.swal2-popup {
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 24px !important;
  backdrop-filter: blur(10px);
}
</style>
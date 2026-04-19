<template>
  <div class="min-h-screen bg-[#05070a] text-slate-200 font-sans selection:bg-indigo-500/30">
    
    <nav class="sticky top-0 w-full p-6 z-50 backdrop-blur-md bg-indigo-500/20 border-b border-white/5">
      <div class="container mx-auto flex justify-between items-center">
        <NuxtLink to="/" class="flex items-center gap-4 group/nav">
          <div class="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 text-2xl group-hover/nav:scale-110 transition-transform duration-500">
            🎸
          </div>
          <div class="flex flex-col">
            <span class="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
              {{ shopInfo?.shopName || "MUSIC STUDIO" }}
            </span>
            <span class="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em]">Official Store</span>
          </div>
        </NuxtLink>
        <button v-if="userCookie" @click="handleLogout" class="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-rose-500/10 hover:text-rose-500 transition-all duration-300">
          Logout
        </button>
      </div>
    </nav>

    <main class="container mx-auto px-6 py-16 max-w-5xl">
      <header class="mb-12 relative">
        <div class="absolute -left-10 top-0 w-1 h-20 bg-indigo-600 rounded-full blur-sm opacity-50"></div>
        <h1 class="text-6xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">
          Booking <span class="text-indigo-500">History</span>
        </h1>
        
        <div class="mt-10 flex flex-wrap gap-3 p-1.5 bg-white/5 border border-white/5 rounded-[2rem] w-fit">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="setActiveTab(tab.id)"
            :class="[
              'px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-500',
              currentTab === tab.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
            ]"
          >
            {{ tab.name }}
            <span class="ml-2 px-2 py-0.5 rounded-full bg-white/10 text-[9px]">{{ getCount(tab.id) }}</span>
          </button>
        </div>
      </header>

      <div v-if="paginatedBookings.length > 0">
        <TransitionGroup name="list" tag="div" class="grid gap-6">
          <div 
            v-for="book in paginatedBookings" 
            :key="book.Booking_ID" 
            class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] p-8 hover:border-indigo-500/30 transition-all duration-500 group relative overflow-hidden shadow-2xl"
          >
            <div class="absolute -right-4 -bottom-6 text-9xl font-black text-white/[0.02] italic uppercase pointer-events-none group-hover:text-white/[0.05] transition-all duration-700">
              #{{ book.Booking_ID }}
            </div>

            <div class="flex flex-col lg:flex-row justify-between items-center gap-8 relative z-10">
              <div class="flex flex-col md:flex-row items-center gap-8 text-center md:text-left w-full">
                <div class="w-32 h-32 rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-700">
                  <img :src="book.room?.Room_Image || 'https://via.placeholder.com/300'" class="w-full h-full object-cover" />
                </div>
                
                <div class="flex-1">
                  <div class="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-4">
                    <h3 class="text-3xl font-black text-white uppercase italic tracking-tight">{{ book.room?.Room_Name }}</h3>
                    <span :class="getStatusUI(book).class" class="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border backdrop-blur-md">
                      {{ getStatusUI(book).text }}
                    </span>
                  </div>
                  
                  <div class="flex flex-wrap justify-center md:justify-start gap-y-3 gap-x-8 text-xs font-bold text-slate-400">
                    <span class="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">📅 {{ formatDate(book.Start_Time) }}</span>
                    <span class="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">⏰ {{ formatTime(book.Start_Time) }} - {{ formatTime(book.End_Time) }}</span>
                  </div>
                </div>
              </div>

              <div class="flex flex-col items-center lg:items-end gap-4 w-full lg:w-auto shrink-0 border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8">
                <div class="text-center lg:text-right">
                  <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">ยอดรวมสุทธิ</p>
                  <p class="text-3xl font-black text-white italic tracking-tighter">฿{{ (book.Duration_Hour * (book.room?.Price_Hour || 0)).toLocaleString() }}</p>
                </div>

                <div v-if="book.Status === 'Pending' && !book.Slip_Image" class="flex flex-col gap-2 w-full">
                  <button 
                    @click="navigateTo(`/booking/payment-${book.Booking_ID}`)"
                    class="w-full md:w-auto min-w-[180px] bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all active:scale-95 shadow-xl shadow-indigo-900/40">
                    แจ้งชำระเงิน
                  </button>
                  <button 
                    @click="cancelBooking(book.Booking_ID)"
                    class="w-full md:w-auto text-rose-500 hover:text-rose-400 font-black text-[9px] uppercase tracking-widest py-2 transition-colors">
                    ยกเลิกการจองนี้
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TransitionGroup>

        <div v-if="totalPages > 1" class="mt-12 flex justify-center items-center gap-4">
          <button @click="currentPage--" :disabled="currentPage === 1" class="pagin-btn">←</button>
          <div class="flex gap-2">
            <button v-for="p in totalPages" :key="p" @click="currentPage = p"
              :class="currentPage === p ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 border-white/10 text-slate-500'"
              class="w-12 h-12 rounded-xl font-black text-xs transition-all border flex items-center justify-center">
              {{ p }}
            </button>
          </div>
          <button @click="currentPage++" :disabled="currentPage === totalPages" class="pagin-btn">→</button>
        </div>
      </div>

      <div v-else class="py-32 text-center bg-white/[0.02] border border-dashed border-white/10 rounded-[4rem] flex flex-col items-center">
        <div class="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center text-4xl mb-6 grayscale opacity-40">📂</div>
        <h3 class="text-xl font-black text-white uppercase italic mb-2">ไม่พบข้อมูลในหน้านี้</h3>
        <button @click="setActiveTab('all')" class="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:underline">กลับไปดูทั้งหมด</button>
      </div>
    </main>
  </div>
</template>

<script setup>
import Swal from "sweetalert2";

const userCookie = useCookie("user_data");
const { data: shopInfo } = await useFetch("/api/admin/shop-info");

// --- States ---
const currentTab = ref('all');
const currentPage = ref(1);
const itemsPerPage = 3;

const tabs = [
  { id: 'all', name: 'ทั้งหมด' },
  { id: 'unpaid', name: 'รอชำระเงิน' },
  { id: 'cancelled', name: 'ยกเลิกการจอง' }, // เปลี่ยนจาก รอตรวจสอบ เป็น ยกเลิกแล้ว
  { id: 'success', name: 'ชำระเสร็จสิ้น' }
];

// ในหน้า my-booking.vue
const { data: myBookings, refresh } = await useFetch("/api/bookings/my-bookings", { 
  query: { 
    // ส่ง ID ของผู้ใช้ที่ Login อยู่ไปตรวจสอบ
    memberId: userCookie.value?.Member_ID || userCookie.value?.id 
  },
  watch: [userCookie] 
});

// --- Logic ---

const setActiveTab = (tabId) => {
  currentTab.value = tabId;
  currentPage.value = 1;
};

const filteredBookings = computed(() => {
  if (!myBookings.value) return [];
  const list = [...myBookings.value].sort((a, b) => b.Booking_ID - a.Booking_ID);

  if (currentTab.value === 'unpaid') {
    return list.filter(b => b.Status === 'Pending' && !b.Slip_Image);
  } else if (currentTab.value === 'cancelled') {
    // กรองเฉพาะรายการที่สถานะเป็น Cancelled
    return list.filter(b => b.Status === 'Cancelled');
  } else if (currentTab.value === 'success') {
    return list.filter(b => b.Status === 'Confirmed');
  }
  return list; // 'all'
});

const getCount = (tabId) => {
  if (!myBookings.value) return 0;
  if (tabId === 'all') return myBookings.value.length;
  if (tabId === 'unpaid') return myBookings.value.filter(b => b.Status === 'Pending' && !b.Slip_Image).length;
  if (tabId === 'cancelled') return myBookings.value.filter(b => b.Status === 'Cancelled').length;
  if (tabId === 'success') return myBookings.value.filter(b => b.Status === 'Confirmed').length;
  return 0;
};

const totalPages = computed(() => Math.ceil(filteredBookings.value.length / itemsPerPage));
const paginatedBookings = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredBookings.value.slice(start, start + itemsPerPage);
});

// ฟังก์ชันยกเลิกการจอง (สำหรับลูกค้ากดยกเลิกเอง)
const cancelBooking = async (id) => {
  const result = await Swal.fire({
    title: 'ยืนยันการยกเลิก?',
    text: "คุณต้องการยกเลิกรายการจองนี้ใช่หรือไม่?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4f46e5',
    cancelButtonColor: '#1e293b',
    confirmButtonText: 'ใช่, ยกเลิกเลย',
    cancelButtonText: 'กลับไปก่อน'
  });

  if (result.isConfirmed) {
    try {
      await $fetch(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        body: { status: 'Cancelled' }
      });
      Swal.fire('สำเร็จ', 'ยกเลิกรายการจองแล้ว', 'success');
      refresh(); // โหลดข้อมูลใหม่
    } catch (error) {
      Swal.fire('ผิดพลาด', 'ไม่สามารถทำรายการได้', 'error');
    }
  }
};

// --- UI Helpers ---
const getStatusUI = (book) => {
  if (book.Status === 'Cancelled') {
    return { text: 'ยกเลิกแล้ว', class: 'bg-rose-500/10 text-rose-500 border-rose-500/20' };
  }
  if (book.Status === 'Pending' && !book.Slip_Image) {
    return { text: 'รอชำระเงิน', class: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20' };
  } 
  if (book.Status === 'Waiting For Review' || (book.Status === 'Pending' && book.Slip_Image)) {
    return { text: 'รอการตรวจสอบ', class: 'bg-amber-500/10 text-amber-500 border-amber-500/20' };
  } 
  if (book.Status === 'Confirmed') {
    return { text: 'ชำระเสร็จสิ้น', class: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' };
  }
  return { text: book.Status, class: 'bg-slate-500/10 text-slate-500 border-slate-500/20' };
};

const formatDate = (d) => new Date(d).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
const formatTime = (d) => new Date(d).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false });

const handleLogout = async () => {
  userCookie.value = null;
  navigateTo("/login");
};

onMounted(() => { if (!userCookie.value) navigateTo("/login"); });
</script>

<style scoped>
.booking-card {
  @apply bg-[#0b0f17] border rounded-[2.5rem] p-8 transition-all duration-500 relative overflow-hidden shadow-2xl;
}

.pagin-btn {
  @apply w-12 h-12 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-indigo-600 hover:border-indigo-600 disabled:opacity-20 transition-all;
}

.list-enter-active, .list-leave-active { transition: all 0.5s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateY(30px); }
</style>
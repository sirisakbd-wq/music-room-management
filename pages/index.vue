<template>
  <div
    class="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30"
  >
    <BookingModal
      v-model="isBookingModalOpen"
      :room="selectedRoom"
      @confirm="handleBookingConfirm"
    />

    <header
      class="relative h-[750px] flex items-center justify-center overflow-hidden"
    >
      <div class="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
          class="w-full h-full object-cover scale-105"
        />
        <div
          class="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950"
        ></div>
      </div>

      <nav class="absolute top-0 w-full p-6 z-50">
        <div
          class="container mx-auto flex justify-between items-center bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] px-8 py-4 shadow-2xl"
        >
          <div class="flex items-center gap-4">
            <div
              class="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20 text-2xl"
            >
              🎸
            </div>
            <div class="flex flex-col">
              <span
                class="text-2xl font-black tracking-tighter text-white uppercase italic leading-none"
              >
                {{ shopInfo?.shopName || "MUSIC STUDIO" }}
              </span>
              <span
                class="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.3em]"
                >Official Store</span
              >
            </div>
          </div>

          <div class="flex items-center gap-4">
            <template v-if="userCookie">
              <UserNav :user-cookie="userCookie" @logout="handleLogout" />
            </template>

            <NuxtLink
              v-else
              to="/login"
              class="bg-white text-slate-950 px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all"
            >
              Login
            </NuxtLink>
          </div>
        </div>
      </nav>

      <div class="relative z-10 text-center px-4 mt-20">
        <div
          class="inline-flex items-center gap-3 px-6 py-2 mb-10 text-[11px] font-black tracking-[0.4em] text-indigo-400 uppercase bg-indigo-400/10 border border-indigo-400/20 rounded-full backdrop-blur-md"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"
            ></span>
            <span
              class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"
            ></span>
          </span>
          High-End Sound System
        </div>
        <h1
          class="text-7xl md:text-9xl font-black text-white mb-8 italic uppercase tracking-tighter leading-tight"
        >
          Play
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400"
            >Loud</span
          ><br />
          Feel
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400"
            >Proud</span
          >
        </h1>
        <p
          class="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
        >
          สตูดิโอเก็บเสียงมาตรฐานระดับสากล พร้อมเครื่องดนตรีระดับท็อป<br />
          <span class="text-amber-500 font-bold italic"
            >เปิดประสบการณ์ซ้อมดนตรีที่เหนือระดับ</span
          >
        </p>
        <div class="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#booking-table"
            class="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-500/20 uppercase tracking-widest"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-6 py-32">
      <section id="booking-table" class="mb-48">
        <div v-if="pendingRooms" class="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div
            v-for="i in 3"
            :key="i"
            class="h-[500px] bg-white/5 rounded-[3rem] animate-pulse"
          ></div>
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div
            v-for="room in rooms"
            :key="room.Room_ID"
            class="group bg-white/[0.02] border border-white/5 rounded-[3.5rem] overflow-hidden hover:border-indigo-500/50 transition-all duration-500 shadow-2xl flex flex-col"
          >
            <div class="h-72 overflow-hidden relative">
              <img
                :src="
                  room.Room_Image ||
                  'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070'
                "
                class="w-full h-full object-cover group-hover:scale-110 transition duration-1000"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"
              ></div>
              <div class="absolute bottom-6 left-8">
                <span
                  class="bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl"
                >
                  {{ room.Room_Type }}
                </span>
              </div>
              <div
                class="absolute top-6 right-6 bg-slate-950/80 backdrop-blur-md px-5 py-2.5 rounded-2xl text-sm font-black text-emerald-400 border border-white/10 shadow-2xl"
              >
                ฿{{ room.Price_Hour }}/Hr
              </div>
            </div>

            <div class="p-10 flex flex-col flex-1">
              <div class="flex justify-between items-start mb-8">
                <div>
                  <h3
                    class="text-3xl font-black text-white mb-2 uppercase tracking-tight"
                  >
                    {{ room.Room_Name }}
                  </h3>
                  <div class="flex items-center gap-2">
                    <div
                      :class="
                        room.Status === 'Available'
                          ? 'bg-emerald-500'
                          : 'bg-rose-500'
                      "
                      class="w-2 h-2 rounded-full animate-pulse"
                    ></div>
                    <p
                      class="text-slate-500 text-[10px] font-black uppercase tracking-widest"
                    >
                      {{
                        room.Status === "Available"
                          ? "พร้อมให้บริการ"
                          : "อยู่ระหว่างปรับปรุง"
                      }}
                    </p>
                  </div>
                </div>
              </div>
              <button
                @click="openBookingModal(room)"
                :disabled="room.Status !== 'Available'"
                class="mt-auto w-full py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl active:scale-95"
                :class="
                  room.Status === 'Available'
                    ? 'bg-white text-slate-950 hover:bg-indigo-600 hover:text-white'
                    : 'bg-slate-900 text-slate-700 cursor-not-allowed border border-white/5'
                "
              >
                {{
                  room.Status === "Available"
                    ? "จองห้องซ้อมตอนนี้"
                    : "ไม่พร้อมใช้งาน"
                }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div
          class="bg-indigo-600 rounded-[3.5rem] p-14 text-white relative overflow-hidden group"
        >
          <div
            class="absolute -right-20 -bottom-20 text-[20rem] font-black italic opacity-10"
          >
            ?
          </div>
          <h3
            class="text-4xl font-black mb-12 italic uppercase tracking-tighter"
          >
            วิธีการจอง
          </h3>
          <ul class="space-y-10 relative z-10">
            <li
              v-for="(step, i) in [
                'เลือกห้องและระบุเวลาที่ต้องการ',
                'โอนชำระเงินตามยอดที่ระบบคำนวณ',
                'แจ้งโอนเงินในหน้าข้อมูลส่วนตัว',
              ]"
              :key="i"
              class="flex gap-8 items-center"
            >
              <span
                class="bg-white/20 backdrop-blur-md w-14 h-14 rounded-[1.5rem] flex items-center justify-center font-black text-xl border border-white/20"
                >{{ i + 1 }}</span
              >
              <span class="text-xl font-bold tracking-tight">{{ step }}</span>
            </li>
          </ul>
        </div>

        <div
          class="bg-white/[0.03] border border-white/10 rounded-[3.5rem] p-14 backdrop-blur-xl flex flex-col justify-center"
        >
          <h3
            class="text-3xl font-black text-white mb-10 flex items-center gap-4 uppercase italic tracking-tighter"
          >
            <span
              class="w-3 h-10 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"
            ></span>
            ข้อมูลการชำระเงิน
          </h3>
          <div
            v-if="pendingInfo"
            class="h-40 bg-white/5 animate-pulse rounded-3xl"
          ></div>
          <div
            v-else
            class="p-8 bg-black/40 rounded-[2.5rem] border border-white/5 group hover:border-emerald-500/30 transition-all flex flex-col md:flex-row gap-10 items-center"
          >
            <div class="flex-1 w-full">
              <p
                class="text-[10px] text-emerald-400 uppercase font-black mb-4 tracking-[0.2em] italic underline underline-offset-4"
              >
                ช่องทางโอนเงิน (Transfer)
              </p>
              <div class="mb-6 border-b border-white/10 pb-6">
                <p
                  class="text-white font-mono text-3xl font-black tracking-tighter mb-1"
                >
                  {{ shopInfo?.accountNumber || "000-0-00000-0" }}
                </p>
                <span class="text-[11px] font-black text-indigo-400">{{
                  shopInfo?.bankName
                }}</span>
              </div>
              <div class="space-y-2">
                <p
                  class="text-slate-400 text-[11px] font-bold uppercase tracking-widest"
                >
                  ชื่อบัญชี:
                  <span class="text-white ml-2">{{
                    shopInfo?.accountName
                  }}</span>
                </p>
                <p
                  class="text-slate-400 text-[11px] font-bold uppercase tracking-widest"
                >
                  พร้อมเพย์:
                  <span class="text-white ml-2">{{
                    shopInfo?.phoneNumber
                  }}</span>
                </p>
              </div>
            </div>
            <div class="flex flex-col items-center gap-4">
              <div class="relative group-hover:scale-105 transition-transform">
                <div
                  class="relative w-36 h-36 bg-white p-3 rounded-[2rem] shadow-2xl"
                >
                  <img
                    :src="`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${
                      shopInfo?.phoneNumber || shopInfo?.accountNumber
                    }`"
                    class="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div class="text-center">
                <span
                  class="block text-[11px] font-black text-white uppercase tracking-[0.2em]"
                  >สแกนคิวอาร์โค้ด</span
                >
                <span
                  class="block text-[9px] font-bold text-emerald-500/60 uppercase"
                  >Scan to Pay</span
                >
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-white/5 bg-[#070a11] py-16 text-center">
      <p
        class="text-[10px] font-black text-slate-700 uppercase tracking-[0.5em]"
      >
        © 2026 {{ shopInfo?.shopName }}. Premium Music Practice Space.
      </p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";

// 1. จัดการข้อมูลสถานะ User จาก Cookie
const userCookie = useCookie("user_data");

// 2. ดึงข้อมูลพื้นฐานร้านและห้องซ้อม
const {
  data: rooms,
  refresh: refreshRooms,
  pending: pendingRooms,
} = await useFetch("/api/admin/rooms");
const { data: shopInfo, pending: pendingInfo } = await useFetch(
  "/api/admin/shop-info"
);

// --- Logic การจองห้อง ---
const isBookingModalOpen = ref(false);
const selectedRoom = ref(null);

const openBookingModal = (room) => {
  if (!userCookie.value) {
    Swal.fire({
      title: "Member Only",
      text: "กรุณาเข้าสู่ระบบเพื่อดำเนินการจองห้องซ้อม",
      icon: "warning",
      background: "#0b0f17",
      color: "#fff",
      confirmButtonText: "Go to Login",
      confirmButtonColor: "#4f46e5",
    }).then((result) => {
      if (result.isConfirmed) navigateTo("/login");
    });
    return;
  }
  selectedRoom.value = room;
  isBookingModalOpen.value = true;
};

const handleBookingConfirm = async (formData) => {
  try {
    const startTime = new Date(`${formData.date}T${formData.time}`);
    const endTime = new Date(
      startTime.getTime() + formData.duration * 60 * 60 * 1000
    );

    await $fetch("/api/bookings", {
      method: "POST",
      body: {
        Member_ID: userCookie.value.id,
        Room_ID: selectedRoom.value.Room_ID,
        Booking_Date: new Date(formData.date),
        Start_Time: startTime,
        End_Time: endTime,
        Duration_Hour: parseInt(formData.duration),
      },
    });

    isBookingModalOpen.value = false;
    await Swal.fire({
      icon: "success",
      title: "จองสำเร็จ!",
      text: "กรุณาชำระเงินและแจ้งสลิปในหน้าประวัติ",
      background: "#0b0f17",
      color: "#fff",
      timer: 2000,
      showConfirmButton: false,
    });

    // Refresh ข้อมูลสถานะห้องหลังจอง
    refreshRooms();
  } catch (e) {
    Swal.fire({
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: e.data?.statusMessage || "ลองใหม่อีกครั้ง",
      background: "#0b0f17",
      color: "#fff",
    });
  }
};

const handleLogout = async () => {
  const res = await Swal.fire({
    title: "ออกจากระบบ?",
    text: "คุณแน่ใจหรือไม่ที่จะออกจากระบบ?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#e11d48",
    cancelButtonColor: "#334155",
    background: "#0f172a",
    color: "#fff",
  });
  if (res.isConfirmed) {
    userCookie.value = null;
    navigateTo("/");
    setTimeout(() => {
      window.location.reload();
    }, 100);
  }
};
</script>

<style scoped>
:global(html) {
  scroll-behavior: smooth;
}
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  @apply bg-slate-950;
}
::-webkit-scrollbar-thumb {
  @apply bg-indigo-600/20 rounded-full border-4 border-slate-950 hover:bg-indigo-500;
}
:deep(.swal2-popup) {
  @apply !rounded-[2.5rem] !border !border-white/10 !shadow-2xl !backdrop-blur-xl;
  background: rgba(15, 23, 42, 0.9) !important;
}
</style>
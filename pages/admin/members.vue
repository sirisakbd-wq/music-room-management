<template>
  <div
    class="flex min-h-screen bg-[#05070a] text-slate-300 font-sans selection:bg-blue-500/30"
  >
    <aside
      class="w-72 bg-[#0b0f17] border-r border-white/5 flex flex-col sticky top-0 h-screen z-40"
    >
      <div class="p-8 border-b border-white/5 text-center">
        <h2 class="text-2xl font-black text-white tracking-tighter">
          🎸 ADMIN PANEL
        </h2>
        <p
          class="text-[10px] text-emerald-500 font-bold tracking-[0.3em] mt-1 uppercase"
        >
          Management System
        </p>
      </div>

      <nav class="flex-1 p-6 space-y-2">
        <div
          class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2"
        >
          Main Menu
        </div>
        <NuxtLink to="/admin" class="nav-link">📊 แดชบอร์ดภาพรวม</NuxtLink>
      <NuxtLink to="/admin/managebooking" class="nav-link">📅 จัดการการจอง</NuxtLink>
        <NuxtLink to="/admin/rooms" class="nav-link"
          >🏠 จัดการห้องซ้อม</NuxtLink
        >
        <NuxtLink to="/admin/members" class="nav-link active"
          >👥 จัดการข้อมูลสมาชิก</NuxtLink
        >

        <div v-if="userCookie?.role === 'OWNER'" class="pt-6">
          <div
            class="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-4 ml-2"
          >
            Owner Only
          </div>
          <NuxtLink to="/admin/staff" class="nav-link"
            >🛡️ จัดการพนักงาน</NuxtLink
          >
          <NuxtLink to="/admin/constants" class="nav-link"
            >⚙️ จัดการข้อมูลค่าคงที่</NuxtLink
          >
        </div>
      </nav>

      <div class="p-6 border-t border-white/5 bg-black/20">
        <div class="flex items-center gap-3 mb-4">
          <div
            class="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20"
          >
            {{ userCookie?.name?.charAt(0) }}
          </div>
          <div class="overflow-hidden">
            <p class="text-xs font-bold text-white truncate">
              {{ userCookie?.name }}
            </p>
            <p class="text-[9px] text-slate-500 uppercase">
              {{ userCookie?.role }}
            </p>
          </div>
        </div>
        <button
          @click="handleLogout"
          class="w-full py-2.5 rounded-xl bg-rose-600/10 hover:bg-rose-600 text-rose-500 hover:text-white text-xs font-bold transition-all border border-rose-600/20 active:scale-95"
        >
          ออกจากระบบ
        </button>
      </div>
    </aside>

    <main class="flex-1 p-10 overflow-x-hidden">
      <div
        class="flex justify-between items-end mb-10 border-l-4 border-blue-500 pl-6"
      >
        <div>
          <h1
            class="text-3xl font-black text-white italic uppercase tracking-tighter"
          >
            Member Management
          </h1>
          <p class="text-sm text-slate-500">
            จัดการข้อมูลลูกค้าและแต้มสะสมทั้งหมดในระบบ
          </p>
        </div>
        <div class="text-right">
          <span
            class="text-[10px] font-bold text-slate-500 uppercase tracking-widest"
            >Total Members</span
          >
          <p class="text-2xl font-black text-blue-500 leading-none">
            {{ members?.length || 0 }}
          </p>
        </div>
      </div>

      <div
        class="bg-[#0b0f17] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl"
      >
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm border-collapse">
            <thead
              class="bg-white/[0.02] text-slate-500 uppercase text-[10px] font-black tracking-widest border-b border-white/5"
            >
              <tr>
                <th class="px-8 py-6">ID</th>
                <th class="px-8 py-6">ข้อมูลสมาชิก</th>
                <th class="px-8 py-6">ติดต่อ</th>
                <th class="px-8 py-6 text-center">แต้มสะสม</th>
                <th class="px-8 py-6 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5">
              <tr
                v-for="member in members"
                :key="member.Member_ID"
                class="hover:bg-white/[0.01] transition-all group"
              >
                <td class="px-8 py-6 font-mono text-slate-600 text-xs">
                  #{{ member.Member_ID }}
                </td>
                <td class="px-8 py-6">
                  <div class="flex items-center gap-4">
                    <div
                      class="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold group-hover:scale-110 transition-transform"
                    >
                      {{ member.Name.charAt(0) }}
                    </div>
                    <div class="flex flex-col">
                      <span
                        class="font-bold text-white group-hover:text-blue-400 transition-colors"
                        >{{ member.Name }}</span
                      >
                      <span class="text-[10px] text-slate-500"
                        >Username: @{{ member.Username }}</span
                      >
                    </div>
                  </div>
                </td>
                <td class="px-8 py-6">
                  <p class="text-white text-xs font-medium">
                    {{ member.Phone }}
                  </p>
                  <p class="text-[10px] text-slate-500 lowercase">
                    {{ member.Email }}
                  </p>
                </td>
                <td class="px-8 py-6 text-center">
                  <div
                    class="inline-flex items-center gap-2 bg-amber-500/10 px-4 py-1.5 rounded-2xl border border-amber-500/20 shadow-sm shadow-amber-900/10"
                  >
                    <span class="text-amber-500 font-black text-xs"
                      >⭐ {{ member.Total_Points }}</span
                    >
                  </div>
                </td>
                <td class="px-8 py-6 text-right space-x-2">
                  <button
                    @click="openEditModal(member)"
                    class="inline-flex items-center justify-center w-9 h-9 bg-blue-500/10 hover:bg-blue-600 text-blue-500 hover:text-white rounded-xl transition-all border border-blue-500/10 shadow-lg active:scale-90"
                    title="Edit"
                  >
                    ✏️
                  </button>
                  <button
                    @click="deleteMember(member.Member_ID)"
                    class="inline-flex items-center justify-center w-9 h-9 bg-rose-500/10 hover:bg-rose-600 text-rose-500 hover:text-white rounded-xl transition-all border border-rose-500/10 shadow-lg active:scale-90"
                    title="Delete"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <Transition name="modal">
      <div
        v-if="showModal"
        class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md"
      >
        <div
          class="bg-[#0b0f17] border border-white/10 w-full max-w-lg rounded-[3rem] shadow-2xl shadow-blue-500/10 overflow-hidden"
        >
          <div
            class="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-blue-500/10 to-transparent"
          >
            <div class="flex items-center gap-5">
              <div
                class="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center text-2xl border border-blue-500/20 shadow-inner"
              >
                👤
              </div>
              <div>
                <h3
                  class="text-2xl font-black text-white uppercase tracking-tighter"
                >
                  Edit Member
                </h3>
                <p
                  class="text-[10px] font-bold text-slate-500 uppercase tracking-widest"
                >
                  Update Customer Information
                </p>
              </div>
            </div>
            <button
              @click="showModal = false"
              class="text-slate-500 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          <div class="p-10 space-y-6">
            <div class="grid grid-cols-1 gap-6">
              <div class="space-y-2">
                <label class="input-label">Full Name / ชื่อ-นามสกุล</label>
                <input
                  v-model="form.Name"
                  type="text"
                  class="premium-input"
                  placeholder="กรอกชื่อสมาชิก"
                />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="input-label">Phone Number</label>
                  <input
                    v-model="form.Phone"
                    type="text"
                    class="premium-input"
                    placeholder="0xx-xxx-xxxx"
                  />
                </div>
                <div class="space-y-2">
                  <label class="input-label text-amber-500">Points ⭐</label>
                  <input
                    v-model="form.Total_Points"
                    type="number"
                    class="premium-input !text-amber-500"
                    placeholder="0"
                  />
                </div>
              </div>
              <div class="space-y-2">
                <label class="input-label">Email Address</label>
                <input
                  v-model="form.Email"
                  type="email"
                  class="premium-input"
                  placeholder="example@mail.com"
                />
              </div>
            </div>
          </div>

          <div class="p-8 bg-black/20 border-t border-white/5 flex gap-4">
            <button
              @click="showModal = false"
              class="flex-1 py-4 text-xs font-black text-slate-500 uppercase hover:text-white transition-all tracking-widest"
            >
              Cancel
            </button>
            <button
              @click="handleUpdate"
              class="flex-[2] py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-900/30 transition-all active:scale-95"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import Swal from "sweetalert2";
definePageMeta({ middleware: "auth-admin" });

const { data: members, refresh } = await useFetch("/api/admin/members");
const userCookie = useCookie("user_data");

// Modal State
const showModal = ref(false);
const form = ref({
  Member_ID: null,
  Name: "",
  Phone: "",
  Email: "",
  Total_Points: 0,
});

const handleLogout = async () => {
  const result = await Swal.fire({
    title: "Logout?",
    text: "คุณต้องการออกจากระบบจัดการใช่หรือไม่?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e11d48",
    background: "#0b0f17",
    color: "#fff",
  });
  if (result.isConfirmed) {
    userCookie.value = null;
    navigateTo("/");
  }
};

const openEditModal = (member) => {
  form.value = { ...member };
  showModal.value = true;
};

const handleUpdate = async () => {
  try {
    await $fetch("/api/admin/members", { method: "PATCH", body: form.value });
    showModal.value = false;
    refresh();
    Swal.fire({
      icon: "success",
      title: "อัปเดตเรียบร้อย",
      background: "#0b0f17",
      color: "#fff",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (e) {
    Swal.fire({
      icon: "error",
      title: "เกิดข้อผิดพลาด",
      text: e.data?.statusMessage,
      background: "#0b0f17",
      color: "#fff",
    });
  }
};

const deleteMember = async (id) => {
  const result = await Swal.fire({
    title: "ยืนยันการลบ?",
    text: "ข้อมูลสมาชิกและการจองทั้งหมดจะหายไป!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#e11d48",
    background: "#0b0f17",
    color: "#fff",
  });
  if (result.isConfirmed) {
    try {
      await $fetch("/api/admin/members", {
        method: "DELETE",
        body: { Member_ID: id },
      });
      refresh();
      Swal.fire({
        icon: "success",
        title: "ลบสมาชิกแล้ว",
        background: "#0b0f17",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (e) {
      Swal.fire({
        icon: "error",
        title: "ไม่สามารถลบได้",
        background: "#0b0f17",
        color: "#fff",
      });
    }
  }
};
</script>

<style scoped>
.nav-link {
  @apply flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-white hover:bg-white/5 transition-all;
}
.nav-link.active {
  @apply bg-blue-600/10 text-blue-400 border border-blue-600/20 font-black;
}

/* Premium Form Elements */
.input-label {
  @apply block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1 mb-1;
}
.premium-input {
  @apply w-full px-5 py-4 bg-black/40 border border-white/5 rounded-2xl outline-none text-white text-sm transition-all duration-300 focus:border-blue-500/50 focus:bg-black/60 focus:ring-4 focus:ring-blue-500/5;
}

/* Modal Animation */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-thumb {
  @apply bg-slate-800 rounded-full;
}
</style>
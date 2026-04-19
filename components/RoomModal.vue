<template>
  <Transition name="modal">
    <div v-if="modelValue" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div class="bg-[#0b0f17] border border-white/5 w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl shadow-indigo-500/10">
        
        <div class="p-8 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-indigo-500/5 to-transparent">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-xl">
              {{ isEdit ? '✏️' : '🏠' }}
            </div>
            <div>
              <h3 class="text-xl font-black text-white uppercase tracking-tighter">
                {{ isEdit ? 'Edit Studio' : 'Create New Studio' }}
              </h3>
              <p class="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Studio Management System</p>
            </div>
          </div>
          <button @click="$emit('update:modelValue', false)" class="text-slate-500 hover:text-white transition-colors">
            ✕
          </button>
        </div>

        <div class="p-8 space-y-8">
          <div class="flex justify-center">
            <div class="w-full h-40 bg-black/40 rounded-3xl border border-dashed border-white/10 overflow-hidden relative group">
              <img v-if="form.Room_Image" :src="form.Room_Image" class="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div v-else class="flex flex-col items-center justify-center h-full text-slate-600">
                <span class="text-3xl mb-2">📸</span>
                <span class="text-[10px] font-bold uppercase tracking-widest">No Preview Available</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-indigo-400 uppercase ml-1 tracking-widest">Studio Name</label>
              <input v-model="form.Room_Name" class="custom-input" placeholder="e.g. Studio A">
            </div>
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-indigo-400 uppercase ml-1 tracking-widest">Room Type</label>
              <input v-model="form.Room_Type" class="custom-input" placeholder="e.g. Full Band">
            </div>
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-emerald-400 uppercase ml-1 tracking-widest">Price / Hour (฿)</label>
              <input v-model="form.Price_Hour" type="number" class="custom-input" placeholder="0.00">
            </div>
            <div class="space-y-1.5" v-if="isEdit">
              <label class="text-[10px] font-bold text-emerald-400 uppercase ml-1 tracking-widest">Status</label>
              <select v-model="form.Status" class="custom-input">
                <option value="Available">Available</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <div class="md:col-span-2 space-y-1.5">
              <label class="text-[10px] font-bold text-amber-400 uppercase ml-1 tracking-widest">Cover Image URL</label>
              <input v-model="form.Room_Image" class="custom-input" placeholder="https://...">
            </div>
          </div>
        </div>

        <div class="p-8 bg-black/20 border-t border-white/5 flex gap-4">
          <button @click="$emit('update:modelValue', false)" class="flex-1 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-all">
            Cancel
          </button>
          <button @click="$emit('save', form)" class="flex-[2] py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-indigo-900/40 transition-all active:scale-95">
            {{ isEdit ? 'Update Changes' : 'Confirm & Create' }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
const props = defineProps(['modelValue', 'isEdit', 'initialData'])
const emit = defineEmits(['update:modelValue', 'save'])

const form = ref({
  Room_Name: '',
  Room_Type: '',
  Price_Hour: 0,
  Room_Image: '',
  Status: 'Available'
})

// อัปเดตข้อมูลเมื่อเปิดโหมดแก้ไข
watch(() => props.initialData, (newVal) => {
  if (newVal) form.value = { ...newVal }
}, { immediate: true })
</script>

<style scoped>
.custom-input {
  @apply w-full px-5 py-3.5 bg-black/40 border border-white/5 rounded-2xl outline-none text-white text-sm transition-all duration-300 focus:border-indigo-500/50 focus:bg-black/60 focus:ring-4 focus:ring-indigo-500/5;
}

.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.9) translateY(20px); }
</style>
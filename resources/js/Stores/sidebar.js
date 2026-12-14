import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSidebarStore = defineStore('sidebar', () => {
  // State
  const sidebar = ref(false);
  const open = ref([]);

  return {
    open,
    sidebar
  }
})
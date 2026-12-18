import { useFetch } from '@/Helpers/useFetch'
import axios from 'axios'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLibraryStore = defineStore('library', () => {
 
    const characters = useFetch('/characters');
    const players = useFetch('/players');
    const events = useFetch('/events');
    const floors = useFetch('/floors');

    const users = useFetch('/users');

    return { 
        characters,
        players,
        events,
        floors,
        
        users,
    }
})
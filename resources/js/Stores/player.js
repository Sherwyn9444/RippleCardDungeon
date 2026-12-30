import { useFetch } from '@/Helpers/useFetch'
import { defineStore } from 'pinia'
import { ref, nextTick} from 'vue'
import { usePage } from '@inertiajs/vue3'

export const usePlayerStore = defineStore('player', () => {

    const page = usePage();

    const data = ref(null);
    const loading = ref(false);

    const player = useFetch('/players');

    async function fetchPlayer() {
        loading.value = true;

        try {
            await player.fetchDatum(page.props.auth.user.id);
            data.value = player.datum.value;
            if (typeof data.value.stats === 'string') {
                data.value.stats = JSON.parse(data.value.stats);
            }
        } finally {
            loading.value = false;
        }
    }

    // Update player data in the store
    async function updatePlayer(updatedData) {
        await nextTick();
        data.value = updatedData;
    }

    async function syncPlayerData(){
        await player.updateDatum(data.value.id, data.value);
    }

    return {
        data,
        loading,
        fetchPlayer,
        updatePlayer,
        syncPlayerData
    };
});
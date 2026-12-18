
<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useLibraryStore } from '@/Stores/library';
import { Head, usePage } from '@inertiajs/vue3';
import { computed, onMounted, ref } from 'vue';
import GameplayRenderer from './Gameplay/GameplayRenderer.vue';
import Swal from 'sweetalert2';
import { completeEvent } from '@/Library/EventComplete.js';
import CharacterSelector from './Gameplay/CharacterSelector.vue';
import axios from 'axios';

const page = usePage();
const library = useLibraryStore();
const events = library.events;
const players = library.players;
const floor = ref([]);
const selectedEvent = ref(null);
const showEvent = ref(false);
const hasPlayerRecord = ref(false);
const playerDataLoaded = ref(false);
const showCharacterSelector = computed(() =>
    playerDataLoaded.value && !hasPlayerRecord.value
);
const player = ref({
    hp: 100,
    gold: 0,
    buffs: [],
    items: [],
});

const gridSize = ref(2);

const sw = Swal.mixin({
    confirmButtonColor: "#41b882",
    cancelButtonColor: "#ff7674",
    customClass: {
        title: "sw-title",
        htmlContainer: "sw-text",
        confirmButton: "sw-confirm-btn",
        cancelButton: "sw-cancel-btn",
    },
});

const canAdvanceFloor = computed(() =>
    floor.value.length > 0 && floor.value.every(event => event.completed)
);

const nextFloor = (n = 4) => {
    if (!hasPlayerRecord.value) return;
    if (floor.value.length && !canAdvanceFloor.value) return;

    gridSize.value = Math.sqrt(n);

    const available = [...(events.data || [])];

    floor.value = available
        .sort(() => Math.random() - 0.5)
        .slice(0, n)
        .map(event => ({
            ...event,
            revealed: false,
            completed: false,
        }));
};

const openEvent = (event) => {
    if (!event.revealed || event.completed) return;
    selectedEvent.value = event;
    showEvent.value = true;
};

const revealEvent = (event) => {
    if (event.completed) return;

    if (!event.revealed) {
        event.revealed = true;
        openEvent(event);
        return;
    }

    openEvent(event);
};

const handleComplete = async(result) => {
    if (selectedEvent.value) {
        selectedEvent.value.completed = true;
        selectedEvent.value.event_name = result.name;
    }

    showEvent.value = false;

    completeEvent(player.value, result);

    await sw.fire({
        title: result.name,
        text: result.description || "You completed the event.",
        icon: "success",
        confirmButtonText: "Proceed",
    });
};

const handleClose = async(result) => {
    if (selectedEvent.value) {
        selectedEvent.value.completed = true;
        selectedEvent.value.event_name = result.name;
    }

    showEvent.value = false;

    await sw.fire({
        title: "Event Left!",
        text: "You left the event.",
        icon: "success",
        confirmButtonText: "Proceed",
    });
};

const normalizeRuntimePlayer = (savedPlayer, character = null) => {
    const stats = savedPlayer.stats || character?.stats || {};
    const maxHp = Number(stats['Max Health'] ?? stats.max_hp ?? stats.Health ?? 100);
    const hp = Number(stats.Health ?? stats.hp ?? maxHp);

    return {
        ...savedPlayer,
        hp,
        max_hp: maxHp,
        gold: Number(stats.Gold ?? stats.gold ?? 0),
        buffs: savedPlayer.buffs || [],
        items: savedPlayer.items || [],
    };
};

const handleCharacterSelect = async (character) => {
    if (hasPlayerRecord.value) return;

    try {
        const stats = character.stats || {};
        const payload = {
            name: character.name,
            description: character.description,
            stats,
            skills: [],
            images: character.images || [],
            buffs: [],
            debuffs: [],
            magics: [],
            curses: [],
            user_id: page.props.auth.user.id,
        };

        const response = await axios.post('/players', payload);
        const savedPlayer = response.data.data || response.data;

        player.value = normalizeRuntimePlayer(savedPlayer, character);
        hasPlayerRecord.value = true;
        nextFloor(4);

        await sw.fire({
            icon: 'success',
            title: `${character.name} selected`,
        });
    } catch (error) {
        await sw.fire({
            icon: 'error',
            title: 'Could not select character',
            text: error.response?.data?.message || error.message,
        });
    }
};

onMounted(async() => {
    await players.fetchDatum(page.props.auth.user.id);

    // if (players.error.value) {
    //     await sw.fire({
    //         icon: 'error',
    //         title: 'Could not load player data',
    //         text: players.error.value.response?.data?.message || players.error.value.message,
    //     });
    //     return;
    // }

    const savedPlayer = players.datum;

    if (savedPlayer && !Array.isArray(savedPlayer) && Object.keys(savedPlayer).length) {
        hasPlayerRecord.value = true;
        player.value = normalizeRuntimePlayer(savedPlayer);
        nextFloor(4);
    }

    playerDataLoaded.value = true;
});
</script>

<template>
    <Head title="Dashboard" />

    <AuthenticatedLayout title="Ripple Card Dungeon">
        <div class="py-12">
            <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div class="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                    <div class="p-6 text-gray-900">

                        <div class="flex justify-between mb-4">
                            <h2 class="text-xl font-bold">Event Floor</h2>
                            <v-btn
                                color="primary"
                                :disabled="!canAdvanceFloor"
                                @click="nextFloor(4)"
                            >
                                Next Floor
                            </v-btn>
                        </div>

                        <!-- Event Cards -->
                        <div
                            v-if="hasPlayerRecord"
                            class="grid gap-4 mx-auto"
                            :style="{
                                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                                maxWidth: `${gridSize * 220}px`
                            }"
                        >
                            <v-card
                                v-for="(event, index) in floor"
                                :key="event.id ?? index"
                                class="cursor-pointer transition-all"
                                height="200"
                                :disabled="event.completed"
                                @click="revealEvent(event)"
                            >
                                <!-- Hidden -->
                                <div
                                    v-if="!event.revealed"
                                    class="h-full flex flex-col items-center justify-center bg-gray-800 text-white"
                                >
                                    <v-icon size="48">mdi-cards-playing-outline</v-icon>
                                    <div class="mt-3 font-bold">?</div>
                                </div>

                                <!-- Revealed -->
                                <div
                                    
                                    class="h-full flex flex-col items-center justify-center pa-4"
                                >
                                    <v-icon size="40" color="primary">
                                        mdi-cards-outline
                                    </v-icon>

                                    <div class="mt-3 font-bold text-center">
                                        {{ event.event_name }}
                                    </div>

                                    <div class="text-caption text-grey mt-2" v-if="event.completed">
                                        <v-icon size="24" color="success">mdi-check-circle</v-icon>
                                        Completed
                                    </div>
                                </div>

                                <!-- Completed -->
                                <!-- <div
                                    v-else
                                    class="h-full flex flex-col items-center justify-center bg-grey-lighten-3"
                                >
                                    <v-icon size="48" color="success">mdi-check-circle</v-icon>
                                    <div class="mt-2 font-weight-bold">Completed</div>
                                </div> -->
                            </v-card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>

    <GameplayRenderer
        v-model:show="showEvent"
        :event="selectedEvent"
        @complete="handleComplete"
        @close="handleClose"
    />

    <CharacterSelector
        :show="showCharacterSelector"
        @select="handleCharacterSelect"
    />
</template>

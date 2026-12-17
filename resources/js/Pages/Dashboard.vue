
<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useLibraryStore } from '@/Stores/library';
import { Head } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';
import GameplayRenderer from './Gameplay/GameplayRenderer.vue';

const library = useLibraryStore();
const events = library.events;

const floor = ref([]);
const selectedEvent = ref(null);
const showEvent = ref(false);

const gridSize = ref(2);

const nextFloor = (n = 4) => {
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
    console.log(event);
    selectedEvent.value = event;
    showEvent.value = true;
};

const revealEvent = (event) => {
    if (event.completed) return;

    if (!event.revealed) {
        event.revealed = true;
        return;
    }

    openEvent(event);
};

const handleComplete = (result) => {
    console.log('Event result:', result);

    if (selectedEvent.value) {
        selectedEvent.value.completed = true;
    }

    showEvent.value = false;
};

const handleClose = () => {
    if (selectedEvent.value) {
        selectedEvent.value.completed = true;
    }
    showEvent.value = false;
};

onMounted(() => {
    nextFloor(4);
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

                            <v-btn color="primary" @click="nextFloor(4)">
                                Next Floor
                            </v-btn>
                        </div>

                        <!-- Event Cards -->
                        <div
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
                                    v-else-if="!event.completed"
                                    class="h-full flex flex-col items-center justify-center pa-4"
                                >
                                    <v-icon size="40" color="primary">
                                        mdi-cards-outline
                                    </v-icon>

                                    <div class="mt-3 font-bold text-center">
                                        {{ event.title ?? event.name }}
                                    </div>

                                    <div class="text-caption text-grey mt-2">
                                        Click to open
                                    </div>
                                </div>

                                <!-- Completed -->
                                <div
                                    v-else
                                    class="h-full flex flex-col items-center justify-center bg-grey-lighten-3"
                                >
                                    <v-icon size="48" color="success">mdi-check-circle</v-icon>
                                    <div class="mt-2 font-weight-bold">Completed</div>
                                </div>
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
</template>

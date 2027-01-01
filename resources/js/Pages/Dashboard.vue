
<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useLibraryStore } from '@/Stores/library';
import { usePlayerStore } from '@/Stores/player';
import { Head, usePage } from '@inertiajs/vue3';
import { computed, onMounted, ref } from 'vue';
import GameplayRenderer from './Gameplay/GameplayRenderer.vue';
import Swal from 'sweetalert2';
import { completeEvent } from '@/Library/EventComplete.js';
import CharacterSelector from './Gameplay/CharacterSelector.vue';
import axios from 'axios';

const page = usePage();
const library = useLibraryStore();
const playerLibrary = usePlayerStore();
const events = library.events;
const players = library.players;
const floor = ref([]);
const floorNumber = ref(1);
const selectedEvent = ref(null);
const showEvent = ref(false);
const hasPlayerRecord = ref(false);
const playerDataLoaded = ref(false);
const showCharacterSelector = computed(() =>{
    return playerDataLoaded.value && !hasPlayerRecord.value;
}
    
);
const player = ref({
    hp: 100,
    gold: 0,
    stats: {},
    skills: [],
    buffs: [],
    debuffs: [],
    magics: [],
    curses: [],
    items: [],
});

const statIcons = {
    health: 'mdi-heart',
    'max health': 'mdi-heart-plus',
    damage: 'mdi-sword',
    ability: 'mdi-auto-fix',
    dodge: 'mdi-run-fast',
    critical: 'mdi-target',
    block: 'mdi-shield',
    magic: 'mdi-creation',
    gold: 'mdi-gold',
    xp: 'mdi-star',
    faith: 'mdi-hands-pray',
    luck: 'mdi-clover',
};

const statusIcons = {
    buffs: 'mdi-arrow-up-bold-circle-outline',
    debuffs: 'mdi-arrow-down-bold-circle-outline',
    curses: 'mdi-skull-outline',
};

const playerDetailSections = computed(() => {
    const toEntries = (value) => {
        if (Array.isArray(value)) {
            return value.map((item, index) => [index, item]);
        }

        if (value && typeof value === 'object') {
            return Object.entries(value);
        }

        return [];
    };

    const sections = [
        { key: 'stats', title: 'Stats', icon: 'mdi-chart-box-outline' },
        { key: 'skills', title: 'Skills', icon: 'mdi-lightning-bolt-outline' },
        { key: 'buffs', title: 'Buffs', icon: 'mdi-arrow-up-bold-circle-outline' },
        { key: 'debuffs', title: 'Debuffs', icon: 'mdi-arrow-down-bold-circle-outline' },
        { key: 'magics', title: 'Magics', icon: 'mdi-auto-fix' },
        { key: 'curses', title: 'Curses', icon: 'mdi-skull-outline' },
    ];

    return sections.map((section) => {
        const entries = toEntries(player.value[section.key])
            .filter(([key]) => section.key !== 'stats' || !['health', 'max health', 'magic', 'max magic', 'gold', 'xp', 'experience'].includes(String(key).toLowerCase()))
            .map(([key, item], index) => {
            const isStatusEffect = ['buffs', 'debuffs', 'curses'].includes(section.key);

            if (isStatusEffect) {
                const effect = item && typeof item === 'object' ? item : {};
                const title = effect.name || effect.title || effect.label || effect.type || String(item ?? key);
                const effectIcon = typeof effect.icon === 'string' && effect.icon
                    ? (effect.icon.startsWith('mdi-') ? effect.icon : `mdi-${effect.icon}`)
                    : statusIcons[section.key];
                // const details = Object.entries(effect)
                //     .filter(([name, value]) => !['name', 'title', 'label', 'icon'].includes(name) && value !== null && value !== '')
                //     .map(([name, value]) => `${name}: ${typeof value === 'object' ? JSON.stringify(value) : value}`);
                const details = {description: effect.description};
                return {
                    title,
                    icon: effectIcon,
                    duration: effect.duration ?? effect.turns ?? (section.key === 'curses' ? '∞' : '—'),
                    details,
                    compact: true,
                };
            }

            if (section.key === 'stats') {
                return {
                    title: key,
                    icon: statIcons[String(key).toLowerCase()] || 'mdi-chart-box-outline',
                    details: [`Value: ${item}`],
                };
            }

            if (!item || typeof item !== 'object') {
                const title = String(item ?? key);
                return { title, details: [] };
            }

            const title = item.name || item.title || item.label || item.type || `${section.title.slice(0, -1)} ${index + 1}`;
            const details = Object.entries(item)
                .filter(([name, value]) => !['name', 'title', 'label', 'type'].includes(name) && value !== null && value !== '')
                .map(([name, value]) => `${name}: ${typeof value === 'object' ? JSON.stringify(value) : value}`);

            return { title, details };
        });

        return {
            ...section,
            entries: entries.length
                ? entries
                : [{ title: 'None', details: [`No ${section.title.toLowerCase()} available yet.`] }],
        };
    });
});

const activePlayerDetailsKey = ref(null);
const activePlayerDetails = computed(() =>
    playerDetailSections.value.find(section => section.key === activePlayerDetailsKey.value)
);

const togglePlayerDetails = (key) => {
    activePlayerDetailsKey.value =
        activePlayerDetailsKey.value === key ? null : key;
};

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

    if (floor.value.length) floorNumber.value += 1;
    gridSize.value = Math.sqrt(n);

    const available = events.data || [];
    const encounters = available.filter(
        event => String(event.type).toLowerCase() === 'encounter'
    );
    const others = available.filter(
        event => String(event.type).toLowerCase() !== 'encounter'
    );

    floor.value = Array.from({ length: n }, () => {
        const preferred = Math.random() < 0.35 ? encounters : others;
        const pool = preferred.length ? preferred : available;

        return pool[Math.floor(Math.random() * pool.length)];
    }).filter(Boolean).map(event => ({
        ...event,
        floorNumber: floorNumber.value,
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

    completeEvent(result);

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
        stats: stats,
        skills: savedPlayer.skills || [],
        debuffs: savedPlayer.debuffs || [],
        magics: savedPlayer.magics || [],
        curses: savedPlayer.curses || [],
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

const savedPlayer = computed(() => playerLibrary.data);
const currentPlayerStats = computed(() => {
    const stats = playerLibrary.data?.stats ?? player.value.stats ?? {};
    return typeof stats === 'string' ? JSON.parse(stats) : stats;
});
const currentHealth = computed(() =>
    Number(currentPlayerStats.value.Health ?? currentPlayerStats.value.health ?? currentPlayerStats.value.hp ?? player.value.hp ?? 0)
);
const maxHealth = computed(() =>
    Number(currentPlayerStats.value['Max Health'] ?? currentPlayerStats.value.max_hp ?? player.value.max_hp ?? 100)
);
const currentMagic = computed(() =>
    Number(currentPlayerStats.value.Magic ?? currentPlayerStats.value.magic ?? 0)
);
const currentGold = computed(() =>
    Number(currentPlayerStats.value.Gold ?? currentPlayerStats.value.gold ?? player.value.gold ?? 0)
);
const currentXp = computed(() =>
    Number(currentPlayerStats.value.XP ?? currentPlayerStats.value.xp ?? currentPlayerStats.value.Experience ?? currentPlayerStats.value.experience ?? 0)
);
const healthProgress = computed(() =>
    maxHealth.value > 0 ? Math.max(0, Math.min(100, (currentHealth.value / maxHealth.value) * 100)) : 0
);

onMounted(async () => {
    await players.fetchDatum(page.props.auth.user.id);
    await playerLibrary.fetchPlayer();
    
    if (
        savedPlayer.value &&
        !Array.isArray(savedPlayer.value) &&
        Object.keys(savedPlayer.value).length
    ) {
        hasPlayerRecord.value = true;
        player.value = normalizeRuntimePlayer(savedPlayer.value);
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

    <v-card
        v-if="hasPlayerRecord && activePlayerDetails"
        id="player-details-window"
        class="player-details-window"
        elevation="8"
    >
        <v-card-title class="d-flex align-center text-subtitle-1">
            {{ activePlayerDetails.title }}
            <v-spacer />
            <v-btn
                icon="mdi-close"
                size="small"
                variant="text"
                aria-label="Close player details"
                @click="activePlayerDetailsKey = null"
            />
        </v-card-title>
        <v-card-text class="player-details-content">
            <div
                v-for="(entry, index) in activePlayerDetails.entries"
                :key="`${entry.title}-${index}`"
                class="player-details-entry"
            >
                <v-tooltip v-if="entry.compact" location="top" max-width="300">
                    <template #activator="{ props: tooltipProps }">
                        <v-chip
                            v-bind="tooltipProps"
                            size="small"
                            variant="tonal"
                            :color="activePlayerDetails.key === 'buffs' ? 'success' : activePlayerDetails.key === 'debuffs' ? 'error' : 'deep-purple'"
                            :aria-label="`${entry.title}, duration ${entry.duration}`"
                        >
                            <v-icon :icon="entry.icon" size="small" class="mr-1" />
                            {{ entry.duration }}
                        </v-chip>
                    </template>

                    <div class="status-effect-tooltip">
                        <div class="font-weight-bold">{{ entry.title }}</div>
                        <div
                            v-for="(detail, detailIndex) in entry.details"
                            :key="detailIndex"
                            class="text-caption"
                        >
                            {{ detail }}
                        </div>
                    </div>
                </v-tooltip>

                <template v-else>
                    <div class="d-flex align-center ga-2 font-weight-bold">
                        <v-icon
                            v-if="entry.icon"
                            :icon="entry.icon"
                            size="small"
                            color="primary"
                        />
                        {{ entry.title }}
                    </div>
                    <div
                        v-for="(detail, detailIndex) in entry.details"
                        :key="detailIndex"
                        class="text-caption"
                    >
                        {{ detail }}
                    </div>
                </template>
            </div>
        </v-card-text>
    </v-card>

    <div v-if="hasPlayerRecord" class="player-details-hud" aria-label="Player details">
        <div class="player-resource-display">
            <div class="d-flex align-center justify-space-between text-caption font-weight-bold">
                <span>Health</span>
                <span>{{ currentHealth }} / {{ maxHealth }}</span>
            </div>
            <v-progress-linear
                :model-value="healthProgress"
                color="error"
                height="8"
                rounded
                :aria-label="`Health ${currentHealth} of ${maxHealth}`"
            />
            <div class="d-flex align-center ga-1 text-caption font-weight-bold">
                <v-icon icon="mdi-creation" size="small" color="deep-purple" />
                Magic: {{ currentMagic }}
            </div>
            <div class="d-flex align-center justify-space-between text-caption font-weight-bold">
                <span><v-icon icon="mdi-gold" size="small" color="amber-darken-2" /> Gold</span>
                <span>{{ currentGold }}</span>
            </div>
            <div class="d-flex align-center justify-space-between text-caption font-weight-bold">
                <span><v-icon icon="mdi-star" size="small" color="amber-darken-2" /> XP</span>
                <span>{{ currentXp }}</span>
            </div>
        </div>
        <div class="player-details-buttons">
            <v-btn
                v-for="section in playerDetailSections"
                :key="section.key"
                :aria-expanded="activePlayerDetailsKey === section.key"
                aria-controls="player-details-window"
                size="small"
                variant="tonal"
                :color="activePlayerDetailsKey === section.key ? 'primary' : undefined"
                :prepend-icon="section.icon"
                @click="togglePlayerDetails(section.key)"
            >
                {{ section.title }}
            </v-btn>
        </div>
    </div>
</template>

<style scoped>
.player-details-window {
    position: fixed;
    right: 24px;
    bottom: 148px;
    z-index: 21;
    width: min(360px, calc(100vw - 24px));
    max-height: min(60vh, 480px);
}

.player-details-hud {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 20;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px;
    max-width: min(460px, calc(100vw - 24px));
    border-radius: 16px;
    background: rgb(255 255 255 / 92%);
    box-shadow: 0 4px 16px rgb(0 0 0 / 18%);
}

.player-resource-display {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.player-details-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.player-details-content {
    max-height: calc(min(60vh, 480px) - 64px);
    overflow-y: auto;
}

.status-effect-tooltip {
    padding: 4px;
}

.player-details-entry + .player-details-entry {
    margin-top: 12px;
    padding-top: 8px;
    border-top: 1px solid rgba(0, 0, 0, 0.12);
}

@media (max-width: 600px) {
    .player-details-window {
        right: 12px;
        bottom: 148px;
    }

    .player-details-hud {
        right: 12px;
        bottom: 12px;
    }
}
</style>

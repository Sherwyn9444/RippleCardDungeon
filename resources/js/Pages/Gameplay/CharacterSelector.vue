<script setup>
import { computed, ref, watch } from 'vue';
import { useLibraryStore } from '@/Stores/library';

const show = defineModel('show', { default: false });

const emits = defineEmits(['select']);

const library = useLibraryStore();
const characters = library.characters;
const selectedId = ref(null);

const availableCharacters = computed(() => characters.data || []);
const selectedCharacter = computed(() =>
    availableCharacters.value.find(character => character.id === selectedId.value)
);

const resolveImage = (character) => {
    const images = character?.images || {};
    const image = images.idle;

    if (!image) return '';

    // External URL
    if (/^https?:\/\//i.test(image)) return image;

    // Public directory
    if (image.startsWith('public/')) {
        return `/${image.slice(7)}`;
    }

    // Character directory inside public/
    if (image.startsWith('Character/')) {
        return `/${image}.png`;
    }

    // Storage directory
    if (image.startsWith('characters/')) {
        return `/storage/${image}`;
    }

    return image.startsWith('/') ? image : `/storage/${image}`;
};

watch(show, async (isShown) => {
    if (!isShown) return;
    if (!characters.data.length) await characters.fetchData();

    if (!selectedId.value && availableCharacters.value.length) {
        selectedId.value = availableCharacters.value[0].id;
    }
});

const selectCharacter = () => {
    if (selectedCharacter.value) {
        emits('select', selectedCharacter.value);
    }
};
</script>

<template>
    <v-dialog
        v-model="show"
        max-width="900"
        persistent
        scrollable
    >
        <v-card>
            <v-card-title class="d-flex align-center px-6 py-5">
                <div>
                    <div class="text-h5 font-weight-bold">Choose Your Character</div>
                    <div class="text-caption text-medium-emphasis">
                        Select an adventurer to begin the dungeon.
                    </div>
                </div>
                <v-spacer />
                <v-icon size="32" color="primary">mdi-sword-cross</v-icon>
            </v-card-title>

            <v-divider />

            <v-card-text class="pa-6">
                <v-progress-linear
                    v-if="characters.loading"
                    indeterminate
                    color="primary"
                />

                <v-alert
                    v-else-if="characters.error"
                    type="error"
                    variant="tonal"
                >
                    Could not load characters: {{ characters.error.message }}
                </v-alert>

                <v-row v-else-if="availableCharacters.length">
                    <v-col
                        v-for="character in availableCharacters"
                        :key="character.id"
                        cols="12"
                        sm="6"
                        md="4"
                    >
                        <v-card
                            :elevation="selectedId === character.id ? 8 : 2"
                            :color="selectedId === character.id ? 'primary' : undefined"
                            variant="outlined"
                            class="character-card cursor-pointer"
                            @click="selectedId = character.id"
                        >
                            <v-img
                                :src="resolveImage(character)"
                                height="220"
                                cover
                            >
                                <template #placeholder>
                                    <div class="h-100 d-flex align-center justify-center">
                                        <v-progress-circular indeterminate />
                                    </div>
                                </template>

                                <template #error>
                                    <div class="h-100 d-flex align-center justify-center bg-grey-lighten-3">
                                        <v-icon size="64" color="grey">mdi-account-outline</v-icon>
                                    </div>
                                </template>
                            </v-img>

                            <v-card-title class="d-flex align-center">
                                {{ character.name }}
                                <v-spacer />
                                <v-icon v-if="selectedId === character.id" color="white">
                                    mdi-check-circle
                                </v-icon>
                            </v-card-title>

                            <v-card-text
                                :class="selectedId === character.id ? 'text-white' : ''"
                                class="text-truncate"
                            >
                                {{ character.description || 'A brave dungeon adventurer.' }}
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>

                <div v-else class="text-center text-grey py-10">
                    <v-icon size="48">mdi-account-off-outline</v-icon>
                    <div class="mt-3">No characters are available.</div>
                </div>

                <v-card
                    v-if="selectedCharacter"
                    class="mt-6"
                    variant="tonal"
                >
                    <v-card-text>
                        <div class="text-subtitle-1 font-weight-bold mb-2">Starting Stats</div>
                        <v-chip
                            v-for="(value, name) in JSON.parse(selectedCharacter.stats) || {}"
                            :key="name"
                            class="ma-1"
                            size="small"
                            variant="outlined"
                        >
                            {{ name }}: {{ value }}
                        </v-chip>
                    </v-card-text>
                </v-card>
            </v-card-text>

            <v-divider />

            <v-card-actions class="px-6 py-4">
                <v-spacer />
                <v-btn
                    color="primary"
                    size="large"
                    :disabled="!selectedCharacter"
                    @click="selectCharacter"
                >
                    Select Character
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>
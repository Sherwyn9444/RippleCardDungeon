
<script setup>
import Rules from '@/Helpers/Rules';
import { ref, computed, watch } from 'vue';

const baseShow = defineModel('show');
const baseForm = defineModel('form');

const emits = defineEmits(['add', 'close']);

const validForm = ref(false);
const loading = ref(false);

const statsList = ref([]);

const isEdit = computed(() => !!baseForm.value?.id);

// Image previews
const imagePreviews = ref([]);

const initializeImages = () => {
    imagePreviews.value = (baseForm.value?.images || []).map(image => ({
        file: null,
        path: image,
        url: `/storage/${image}`,
        existing: true,
    }));
};

watch(baseShow, (value) => {
    if (value) {
        baseForm.value.stats ??= {};
        baseForm.value.images ??= [];
        initializeImages();
    }
});

watch(baseShow, (show) => {
    if (show) {
        try {
            const stats = typeof baseForm.value.stats === 'string'
                ? JSON.parse(baseForm.value.stats || '{}')
                : baseForm.value.stats || {};

            statsList.value = Object.entries(stats).map(
                ([key, value]) => ({
                    key,
                    value,
                })
            );
        } catch (error) {
            statsList.value = [];
        }

        baseForm.value.images ??= {};
        initializeImages();
    }
});

const addStat = () => {
    statsList.value.push({
        key: '',
        value: '',
    });
};

const removeStat = (index) => {
    statsList.value.splice(index, 1);
};

const updateStats = () => {
    const stats = {};

    statsList.value.forEach(item => {
        const key = item.key.trim();

        if (key) {
            stats[key] = item.value;
        }
    });

    baseForm.value.stats = JSON.stringify(stats);
};

// Images
const addImages = (event) => {
    const files = Array.from(event.target.files || []);

    files.forEach(file => {
        if (!file.type.startsWith('image/')) return;

        imagePreviews.value.push({
            file,
            url: URL.createObjectURL(file),
            existing: false,
        });
    });

    event.target.value = '';
};

const removeImage = (index) => {
    const image = imagePreviews.value[index];

    if (!image.existing) {
        URL.revokeObjectURL(image.url);
    }

    imagePreviews.value.splice(index, 1);
};

// Submit
const submitForm = async () => {
    if (!validForm.value) return;

    // baseForm.value.stats = statsList.value;
    updateStats();

    // Existing image paths
    baseForm.value.images = imagePreviews.value
        .filter(image => image.existing)
        .map(image => image.path);

    // Newly uploaded image files
    baseForm.value.new_images = imagePreviews.value
        .filter(image => !image.existing)
        .map(image => image.file);

    emits('add');
};
</script>

<template>
    <v-dialog
        v-model="baseShow"
        max-width="1200"
        persistent
        scrollable
    >
        <v-card title="Character Details">
            <v-form
                @submit.prevent="submitForm"
                v-model="validForm"
            >
                <v-card-text>
                    <!-- Name -->
                    <v-text-field
                        label="Name"
                        v-model="baseForm.name"
                        :rules="[Rules.required]"
                        variant="outlined"
                    />

                    <!-- Description -->
                    <v-textarea
                        label="Description"
                        v-model="baseForm.description"
                        variant="outlined"
                        rows="4"
                        auto-grow
                    />

                    <v-divider class="my-4" />

                    <!-- Stats -->
                    <div class="d-flex align-center justify-space-between mb-3">
                        <h3 class="text-subtitle-1 font-weight-bold">
                            Character Stats
                        </h3>

                        <v-btn
                            prepend-icon="mdi-plus"
                            color="primary"
                            variant="tonal"
                            size="small"
                            @click="addStat"
                        >
                            Add Stat
                        </v-btn>
                    </div>

                    <v-row
                        v-for="(stat, index) in statsList"
                        :key="index"
                        align="center"
                        no-gutters
                    >
                        <v-col cols="5">
                            <v-text-field
                                label="Stat Name"
                                v-model="stat.key"
                                variant="outlined"
                                hide-details
                                density="compact"
                            />
                        </v-col>

                        <v-col cols="5">
                            <v-text-field
                                label="Value"
                                v-model="stat.value"
                                variant="outlined"
                                hide-details
                                density="compact"
                            />
                        </v-col>

                        <v-col cols="2">
                            <v-btn
                                icon="mdi-delete"
                                color="error"
                                variant="text"
                                @click="removeStat(index)"
                            />
                        </v-col>
                    </v-row>

                    <v-divider class="my-4" />

                    <!-- Images -->
                    <div class="d-flex align-center justify-space-between mb-3">
                        <h3 class="text-subtitle-1 font-weight-bold">
                            Character Images
                        </h3>

                        <v-btn
                            prepend-icon="mdi-image-plus"
                            color="primary"
                            variant="tonal"
                            size="small"
                            @click="$refs.imageInput.click()"
                        >
                            Add Images
                        </v-btn>

                        <input
                            ref="imageInput"
                            type="file"
                            accept="image/*"
                            multiple
                            hidden
                            @change="addImages"
                        />
                    </div>

                    <v-row v-if="imagePreviews.length">
                        <v-col
                            v-for="(image, index) in imagePreviews"
                            :key="index"
                            cols="6"
                            sm="4"
                            md="3"
                        >
                            <v-card
                                variant="outlined"
                                class="position-relative"
                            >
                                <v-img
                                    :src="image.url"
                                    height="150"
                                    cover
                                />

                                <v-btn
                                    icon="mdi-close"
                                    color="error"
                                    size="small"
                                    class="position-absolute"
                                    style="top: 5px; right: 5px"
                                    @click="removeImage(index)"
                                />
                            </v-card>
                        </v-col>
                    </v-row>

                    <div
                        v-else
                        class="text-center text-grey py-8 border rounded-lg"
                    >
                        <v-icon size="40">mdi-image-off-outline</v-icon>
                        <p>No images selected</p>
                    </div>
                </v-card-text>

                <v-divider />

                <v-card-actions class="pa-4">
                    <v-spacer />

                    <v-btn
                        text="Close"
                        @click="emits('close')"
                    />

                    <v-btn
                        :text="isEdit ? 'Update' : 'Save'"
                        color="primary"
                        type="submit"
                    />
                </v-card-actions>
            </v-form>
        </v-card>
    </v-dialog>
</template>

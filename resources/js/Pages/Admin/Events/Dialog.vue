
<script setup>
import Rules from '@/Helpers/Rules';
import { ref, computed, watch } from 'vue';

const baseShow = defineModel('show');
const baseForm = defineModel('form');

const emits = defineEmits(['add', 'close']);

const validForm = ref(false);
const formRef = ref(null);

const isEdit = computed(() => !!baseForm.value?.id);

const eventTypes = [
    'Encounter',
    'Fountain',
    'Shop',
    'Challenge',
    'Festival',
    'Other',
];

const submitForm = async () => {
    const { valid } = await formRef.value.validate();

    if (!valid) return;

    emits('add');
};
</script>

<template>
    <v-dialog
        v-model="baseShow"
        max-width="800"
        persistent
    >
        <v-card>
            <v-card-title>
                {{ isEdit ? 'Edit Event' : 'Add New Event' }}
            </v-card-title>

            <v-divider />

            <v-form
                ref="formRef"
                v-model="validForm"
                @submit.prevent="submitForm"
            >
                <v-card-text>
                    <v-text-field
                        label="Event Name"
                        v-model="baseForm.name"
                        :rules="[Rules.required]"
                        variant="outlined"
                        density="compact"
                    />

                    <v-select
                        label="Event Type"
                        v-model="baseForm.type"
                        :items="eventTypes"
                        :rules="[Rules.required]"
                        variant="outlined"
                        density="compact"
                    />

                    <v-textarea
                        label="Description"
                        v-model="baseForm.description"
                        variant="outlined"
                        rows="4"
                        auto-grow
                        density="compact"
                    />
                </v-card-text>

                <v-divider />

                <v-card-actions class="pa-4">
                    <v-spacer />

                    <v-btn
                        text="Close"
                        variant="text"
                        @click="emits('close')"
                    />

                    <v-btn
                        :text="isEdit ? 'Update' : 'Save'"
                        color="primary"
                        type="submit"
                        variant="flat"
                    />
                </v-card-actions>
            </v-form>
        </v-card>
    </v-dialog>
</template>

<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const drink = () => {
    emits('complete', {
        type: 'heal',
        amount: 20,
    });
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/Fountain.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Magic Fountain
        </v-card-title>

        <v-card-text>
            You discovered a mysterious fountain!

            <p class="mt-3">
                Would you like to drink?
            </p>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn @click="emits('close')">
                Leave
            </v-btn>

            <v-spacer />

            <v-btn color="primary" @click="drink">
                Drink
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
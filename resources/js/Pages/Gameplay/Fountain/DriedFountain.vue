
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
    <v-img
        src="/Images/DriedFountain.png"
        height="250"
        width="100%"
        contain
        class="my-5"
    />
    <v-card-title>Dried Fountain</v-card-title>

    <v-card-text>
        You discovered a dried fountain!

        <p>Would you like to drink?</p>
    </v-card-text>

    <v-card-actions>
        <v-btn @click="emits('close')">
            Leave
        </v-btn>

        <v-spacer />

        <v-btn color="primary" @click="drink">
            Drink
        </v-btn>
    </v-card-actions>
</template>


<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const drink = () => {
    emits('complete', {
        name: 'Dried Fountain',
        type: 'heal',
        amount: 0,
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
        <v-btn @click="emits('close', { name: 'Dried Fountain' })">
            Leave
        </v-btn>

        <v-spacer />

        <v-btn color="primary" @click="drink">
            Drink
        </v-btn>
    </v-card-actions>
</template>

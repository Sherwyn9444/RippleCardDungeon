
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const drink = () => {
    emits('complete', {
        name: 'Cursed Fountain',
        type: 'heal',
        amount: 20,
        additional: ['curse'],
    });
};
</script>

<template>
    <v-img
        src="/Images/CursedFountain.png"
        height="250"
        width="100%"
        contain
        class="my-5"
    />
    <v-card-title>Cursed Fountain</v-card-title>

    <v-card-text>
        You discovered a cursed fountain!

        <p>Would you like to drink?</p>
    </v-card-text>

    <v-card-actions>
        <v-btn @click="emits('close', { name: 'Cursed Fountain' })">
            Leave
        </v-btn>

        <v-spacer />

        <v-btn color="primary" @click="drink">
            Drink
        </v-btn>
    </v-card-actions>
</template>

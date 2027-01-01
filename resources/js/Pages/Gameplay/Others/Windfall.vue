<script setup>
const emits = defineEmits(['close', 'complete']);

const claimWindfall = () => {
    emits('complete', {
        name: 'Windfall',
        description: 'You found 10 gold and gained 10 XP.',
        type: 'gold',
        amount: 10,
        xp: 10,
    });
};
</script>

<template>
    <v-card>
        <v-card-title class="text-h5 px-6 pt-5">
            Windfall
        </v-card-title>

        <v-card-text>
            You found a small stash of treasure: 10 gold and 10 XP.
        </v-card-text>

        <v-card-actions class="px-6 pb-5">
            <v-spacer />
            <v-btn color="primary" @click="claimWindfall">
                Claim
            </v-btn>
        </v-card-actions>
    </v-card>
</template>
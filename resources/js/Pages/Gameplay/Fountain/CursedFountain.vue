
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    drink: () => {
        emits('complete', {
            name: 'Cursed Fountain - Drink',
            description: 'Drink from the mysterious cursed fountain to restore 20 HP, but the corrupted water will inflict a curse upon you.',
            type: 'heal',
            amount: 20,
            additional: ['curse'],
        });
    },

    purify: () => {
        emits('complete', {
            name: 'Cursed Fountain - Purify',
            description: 'Perform a purification ritual at the fountain to remove curses and cleanse your corrupted soul.',
            type: '',
            amount: 1,
            additional: ['cleanse'],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/CursedFountain.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Cursed Fountain
        </v-card-title>

        <v-card-text>
            You discovered a cursed fountain!

            <p class="mt-3">
                Its dark waters emit an ominous aura.
                Despite its corrupted appearance, you sense
                a faint healing power within.
            </p>

            <p class="mt-3">
                Strange symbols are carved around the fountain.
                Perhaps its curse can be broken.
            </p>

            <p class="mt-4 font-weight-bold">
                What would you like to do?
            </p>

            <v-list>
                <v-list-item
                    title="Drink"
                    subtitle="Restore 20 HP, but receive a curse."
                    prepend-icon="mdi-cup-water"
                    @click="activities.drink"
                />

                <v-list-item
                    title="Purify"
                    subtitle="Attempt to cleanse the fountain's corrupted energy."
                    prepend-icon="mdi-water-check"
                    @click="activities.purify"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn
                @click="emits('close', {
                    name: 'Cursed Fountain - Leave'
                })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

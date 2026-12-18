
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    fill: () => {
        emits('complete', {
            name: 'Dried Fountain - Fill',
            type: 'restore',
            amount: 1,
            additional: ['fountain'],
        });
    },

    drink: () => {
        emits('complete', {
            name: 'Dried Fountain - Fill & Drink',
            type: 'heal',
            amount: 20,
            additional: [],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/DriedFountain.png"
            height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Dried Fountain
        </v-card-title>

        <v-card-text>
            You discovered a dried fountain!

            <p class="mt-3">
                The fountain appears to have run dry long ago.
                Its empty basin is covered in dust and cracks,
                but it seems to still be functional.
            </p>

            <p class="mt-3">
                Perhaps you can restore its water or find
                a way to use what's left of its magic.
            </p>

            <p class="mt-4 font-weight-bold">
                What would you like to do?
            </p>

            <v-list>
                <v-list-item
                    title="Fill"
                    subtitle="Restore the fountain and leave it for future use."
                    prepend-icon="mdi-water-plus"
                    @click="activities.fill"
                />

                <v-list-item
                    title="Fill & Drink"
                    subtitle="Fill the fountain and drink its water to restore 20 HP."
                    prepend-icon="mdi-cup-water"
                    @click="activities.drink"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn
                @click="emits('close', {
                    name: 'Dried Fountain - Leave'
                })"
            >
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

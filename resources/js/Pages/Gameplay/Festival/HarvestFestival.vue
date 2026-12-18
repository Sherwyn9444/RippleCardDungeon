
<script setup>
const props = defineProps({
    event: Object,
});

const emits = defineEmits(['close', 'complete']);

const activities = {
    feast: () => {
        emits('complete', {
            name: 'Harvest Festival - Harvest Feast',
            type: 'heal',
            amount: 40,
            additional: [],
        });
    },

    apple: () => {
        emits('complete', {
            name: 'Harvest Festival - Golden Apple',
            type: 'item',
            amount: 1,
            additional: ['golden_apple'],
        });
    },

    harvest: () => {
        const gold = Math.floor(Math.random() * 70) + 30;

        emits('complete', {
            name: 'Harvest Festival - Lucky Harvest',
            type: 'gold',
            amount: gold,
            additional: [],
        });
    },
};
</script>

<template>
    <v-card>
        <v-img
            src="/Images/HarvestFestival.png"
           height="250"
            width="100%"
            contain
            class="my-5"
        />

        <v-card-title class="text-h5">
            Harvest Festival
        </v-card-title>

        <v-card-text>
            You stumbled upon a lively harvest festival!

            <p class="mt-3">
                The smell of freshly baked bread fills the air.
                Colorful stalls display fruits, vegetables,
                and delicious meals. Everyone seems delighted
                by the bountiful harvest.
            </p>

            <p class="mt-3 font-weight-bold">
                How would you like to participate?
            </p>

            <v-list>
                <v-list-item
                    title="Harvest Feast"
                    subtitle="Enjoy a hearty meal and restore your health."
                    prepend-icon="mdi-food"
                    @click="activities.feast"
                />

                <v-list-item
                    title="Golden Apple"
                    subtitle="Receive a special fruit from the harvest."
                    prepend-icon="mdi-apple"
                    @click="activities.apple"
                />

                <v-list-item
                    title="Lucky Harvest"
                    subtitle="Help gather the harvest and earn some gold."
                    prepend-icon="mdi-sack"
                    @click="activities.harvest"
                />
            </v-list>
        </v-card-text>

        <v-card-actions class="pa-4">
            <v-btn @click="emits('close', { name: 'Harvest Festival - Leave' })">
                Leave
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

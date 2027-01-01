
<script setup>
import { computed, defineAsyncComponent } from 'vue';

const show = defineModel('show', { default: false });

const props = defineProps({
    event: {
        type: Object,
        default: null,
    },
});

const emits = defineEmits(['complete','close']);

const modules = import.meta.glob('./**/*.vue');

// console.log('Available gameplay components:', Object.keys(modules));

const components = Object.fromEntries(
    Object.entries(modules).map(([path, loader]) => {
        const name = path
            .replace('./', '')
            .replace('.vue', '');

        return [name, defineAsyncComponent(loader)];
    })
);

const currentComponent = computed(() => {
    const type = props.event?.type;

    if (!type) return null;

    const folder = type === 'Shop' ? 'Merchant' : type;
    const available = Object.keys(components)
        .filter(path => path.startsWith(`${folder}/`));

    if (!available.length) return null;

    const randomPath = available[
        Math.floor(Math.random() * available.length)
    ];

    return components[randomPath];
});

</script>

<template>
    <v-dialog v-model="show" max-width="700" persistent>
        <v-card v-if="currentComponent">
            <component
                :is="currentComponent"
                :event="event"
                @close="emits('close', $event)"
                @complete="emits('complete', $event)"
            />
        </v-card>

        <v-card v-else>
            <v-card-title>Component not found</v-card-title>

            <v-card-text>
                Requested: {{ event?.component }}

                <div class="mt-4">
                    Available components:
                    <ul>
                        <li v-for="name in Object.keys(components)" :key="name">
                            {{ name }}
                        </li>
                    </ul>
                </div>
            </v-card-text>

            <v-card-actions>
                <v-btn @click="emits('close', { name: 'Nothing...' })">
                    Leave
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

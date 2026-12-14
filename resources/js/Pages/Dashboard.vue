<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useLibraryStore } from '@/Stores/library';
import { Head } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';
import StoryView from './Story/StoryView.vue';

const library = useLibraryStore();
const story = library.stories;

const selectedStory = ref(null);
const showStory = ref(false);

onMounted(()=>{
    story.fetchData();
    console.log(story.data);
});

const openStory = (story)=>{
    selectedStory.value = story;
    showStory.value = true;
}
</script>

<template>
    <Head title="Dashboard" />

    <AuthenticatedLayout>
        <template #header>
            <h2
                class="text-xl font-semibold leading-tight text-gray-800"
            >
                Dashboard
            </h2>
        </template>

        <div class="py-12">
            <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div
                    class="overflow-hidden bg-white shadow-sm sm:rounded-lg"
                >
                    <div class="p-6 text-gray-900">
                        <div class="flex flex-wrap gap-2">
                            <v-card v-for="story in story.data" class="w-full w-[400px] h-[200px]" @click="openStory(story)">
                                <v-card-title>{{ story.name }}</v-card-title>
                                <v-card-subtitle>{{ story.title }}</v-card-subtitle>
                                <v-card-text>{{ story.description }}</v-card-text>
                            </v-card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>

    <StoryView v-model:form="selectedStory" v-model:show="showStory" @close="showStory = false"/>
</template>

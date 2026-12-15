<script setup>
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { useLibraryStore } from '@/Stores/library';
import { Head } from '@inertiajs/vue3';
import { onMounted, ref } from 'vue';

const library = useLibraryStore();

onMounted(()=>{
    
});

</script>

<template>
    <Head title="Dashboard" />

    <AuthenticatedLayout title="Ripple Card Dungeon">
        <div class="py-12">
            <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div
                    class="overflow-hidden bg-white shadow-sm sm:rounded-lg"
                >
                    <div class="p-6 text-gray-900">
                        <div class="flex flex-wrap gap-2">
                            <v-card vclass="w-full w-[400px] h-[200px]">
                                
                            </v-card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
</template>

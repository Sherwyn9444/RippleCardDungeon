<script setup>
import { useFetch } from '@/Helpers/useFetch';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
import { Head, usePage } from '@inertiajs/vue3';
import { nextTick, onMounted, computed, ref } from 'vue';
import { useLibraryStore } from '@/Stores/library';
import Dialog from './Dialog.vue';
import moment from 'moment';
import axios from 'axios';

const page = usePage();

const search = ref('');
const dialogShow = ref(false);
const dialogForm = ref({
    id: null,
    name: '',
    description: '',
    stats: {},
    images: [],
    new_images: [],
});

const viewShow = ref(false);
const viewForm = ref({
    id: null,
    name: '',
});

const specificationShow = ref(false);
const specificationForm = ref({});

const libraryStore = useLibraryStore();
const library = libraryStore.characters;

const dataHeaders = ref([
    {
        title: '#',
        key: 'id',
    },
    {
        title: 'Name',
        key: 'name',
        minWidth: '250px'
    },
    {
        title: 'Description',
        key: 'description',
    },
    {
        title: 'Stats',
        key: 'stats',
        value: (item) => {
            try {
                const stats = JSON.parse(item.stats || '{}');

                return Object.entries(stats)
                    .map(([key, val]) => `${key}: ${val}`)
                    .join(', ');
            } catch (error) {
                return '';
            }
        },
        width: '200px'
    },
    {
        title: 'Actions',
        key: 'actions',
        align: 'end',
        sortable: false,
        width: '120px'
    }
]);

const filter = ref({
    search: '',
    item_type: [],
    selected_year: false,
});

const newDialog = () => {
    dialogForm.value = {
        id: null,
        name: '',
        description: '',
        stats: {},
        images: [],
        new_images: [],
    };

    dialogShow.value = true;
};
const openDialog = (data) => {
    dialogForm.value = { ...data };
    dialogShow.value = true;
};

const prepareFormData = (data) => {
    const formData = new FormData();

    formData.append('name', data.name ?? '');
    formData.append('description', data.description ?? '');
    formData.append('stats', JSON.stringify(data.stats ?? {}));

    // Existing images (paths)
    (data.images ?? []).forEach((image, index) => {
        formData.append(`images[${index}]`, image);
    });

    // New image files
    (data.new_images ?? []).forEach((image, index) => {
        formData.append(`new_images[${index}]`, image);
    });

    return formData;
};

const addData = async () => {
    try {
        const isEdit = !!dialogForm.value.id;
        const id = dialogForm.value.id;
        console.log(dialogForm.value);
        const formData = prepareFormData(dialogForm.value);

        let response;

        if (isEdit) {
            // Laravel PUT method spoofing for file uploads
            formData.append('_method', 'PUT');

            response = await axios.post(
                `/characters/${id}`,
                formData
            );

            const index = library.data.findIndex(
                item => item.id == id
            );

            if (index !== -1) {
                library.data[index] = response.data.data ?? response.data;
            }

            toast.fire({
                icon: 'success',
                title: 'Item Updated successfully'
            });

        } else {
            response = await axios.post(
                '/characters',
                formData
            );

            library.data = [
                ...library.data,
                response.data.data ?? response.data
            ];

            toast.fire({
                icon: 'success',
                title: 'Item Added successfully'
            });
        }

        dialogShow.value = false;

    } catch (err) {
        toast.fire({
            icon: 'error',
            title: 'Something went wrong',
            text: err.response?.data?.message ?? err.message
        });

        console.error(err.response?.data ?? err);
    }
};

const deleteData = async (id) => {
    // Show the confirmation dialog
    const result = await Swal.fire({
        title: 'Are you sure?',
        text: 'You won\'t be able to revert this!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel'
    });

    // If the user confirmed, proceed with deleting the data
    if (result.isConfirmed) {
        try{
            await library.deleteDatum(id); // Call the delete function
            library.fetchData();
            toast.fire({
                icon: 'success',
                title: 'Deleted successfully'
            });
        }catch(err){
            toast.fire({
                icon: 'error',
                title: 'Something went wrong',
                text: err.message,
            });
            console.error(err);
        }
        
    } else {
        toast.fire({
            icon: 'info',
            title: 'Deletion canceled'
        });
    }
};

const sortedData = computed(() => {
    return [...library.data]
        .sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        );
});
</script>

<template>
    <Head title="Form" />

    <AuthenticatedLayout title="Items">
        <div class="mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div
                class="overflow-hidden bg-white shadow-sm sm:rounded-lg"
            >
                <div class="p-6 text-gray-900">
                    <div class="flex justify-between items-center gap-5 mb-2">
                        <v-text-field variant="outlined" v-model="filter.search" label="Search" prepend-inner-icon="mdi-magnify" density="compact" hide-details></v-text-field>
                        <v-btn prepend-icon="mdi-plus" color="primary" @click="newDialog">Add New</v-btn>
                    </div>

                    <v-card rounded="lg" elevation="2" class="overflow-hidden">
                        <v-divider />

                        <v-data-table
                            :headers="dataHeaders"
                            :items="sortedData"
                            :loading="library.loading"
                            :search="filter.search"
                            class="item-table"
                            hover
                        >
                            <template #item.actions="{ item }">
                                <div class="d-flex justify-end ga-2">
                                    <v-btn
                                        icon
                                        size="small"
                                        color="primary"
                                        variant="tonal"
                                        @click="openDialog(item)"
                                    >
                                        <v-icon>mdi-pencil</v-icon>
                                        <v-tooltip activator="parent" location="top">
                                            Edit Item
                                        </v-tooltip>
                                    </v-btn>

                                    <v-btn
                                        icon
                                        size="small"
                                        color="error"
                                        variant="tonal"
                                        @click="deleteData(item.id)"
                                    >
                                        <v-icon>mdi-delete</v-icon>
                                        <v-tooltip activator="parent" location="top">
                                            Delete Item
                                        </v-tooltip>
                                    </v-btn>
                                </div>
                            </template>
                        </v-data-table>
                    </v-card>
                </div>
            </div>
        </div>
    </AuthenticatedLayout>
    
    <Dialog :show="dialogShow" :form="dialogForm" @add="addData" @close="dialogShow = false"></Dialog>
</template>
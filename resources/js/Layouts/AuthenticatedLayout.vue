<script setup>
import { onMounted, ref, watch } from 'vue';
import { router, usePage, useRemember } from '@inertiajs/vue3'
import { useSidebarStore } from '@/Stores/sidebar';
import { initializeStores } from '@/initializeStores';

const page = usePage();
const showingSidebar = ref(true); // Sidebar toggle state
defineProps({
  title: {
    Type: String,
    default: 'Application Title'
  }
});

initializeStores();
// const sidebar = useSidebarStore();
const sidebar = useSidebarStore();

const libraries = [
    { id: 1, name: 'Users', route: 'admin.users', icon: 'mdi-account-box' },
    { id: 2, name: 'Characters', route: 'admin.character', icon: 'mdi-account-box' },
    { id: 3, name: 'Event', route: 'admin.event', icon: 'mdi-image-filter-hdr-outline' },
];

const logout = () => {
    axios.post(route('logout')).then(() => {
        window.location.href = route('login');
    });
}
</script>

<template>
  <v-app>
    <!-- Sidebar -->
    <v-navigation-drawer 
      v-model="sidebar.sidebar"
      app 
      :width="sidebar.sidebar ? 256 : 80" 
      class="elevation-4"
      temporary
    >
      <!-- Sidebar Content -->
      <v-list dense v-model:opened="sidebar.open">
        <!-- Logo or application name can go here -->
        <v-list-item>
            <v-list-item-title class="text-h6">Your Logo</v-list-item-title>
        </v-list-item>

        <v-list-item prepend-icon="mdi-view-dashboard" @click="router.visit(route('dashboard'))" :class="{ 'v-btn--active': route().current('dashboard') }">
            <v-list-item-title>Dashboard</v-list-item-title>
        </v-list-item>

        <!-- Sidebar links using Vuetify's v-btn with Inertia's route() -->
        <!-- <v-list-item prepend-icon="mdi-view-dashboard" @click="router.visit(route('dashboard'))" :class="{ 'v-btn--active': route().current('dashboard') }">
            <v-list-item-title>Dungeon</v-list-item-title>
        </v-list-item>

        <v-list-item prepend-icon="mdi-view-dashboard" @click="router.visit(route('admin.character'))" :class="{ 'v-btn--active': route().current('admin.character') }">
            <v-list-item-title>Character</v-list-item-title>
        </v-list-item> -->

        <!-- <v-list-item prepend-icon="mdi-book-open-blank-variant" @click="router.visit(route('story'))" :class="{ 'v-btn--active': route().current('story') }">
            <v-list-item-title>Story</v-list-item-title>
        </v-list-item> -->

        <v-list-group value="Admin">
          <template #activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-bookshelf">
              <v-list-item-title>Admin</v-list-item-title>
            </v-list-item>
          </template>

          <v-list-item
            v-for="library in libraries"
            :key="library.id"
            :prepend-icon="library.icon"
            @click="router.visit(route(library.route))"
            :class="{ 'v-btn--active': route().current(library.route) }"
          >
            <v-list-item-title>{{ library.name }}</v-list-item-title>
          </v-list-item>
        </v-list-group>

        <v-list-group value="Account">
          <template #activator="{ props }">
            <v-list-item v-bind="props" prepend-icon="mdi-account">
              <v-list-item-title>Account</v-list-item-title>
              <v-list-item-subtitle style="font-size: 9px;">{{page.props.auth.user.name}}</v-list-item-subtitle>
            </v-list-item>
          </template>

          <v-list-item
            prepend-icon="mdi-account-edit"
            :href="route('profile.edit')"
            :class="{ 'v-btn--active': route().current('profile.edit') }"
          >
            <v-list-item-title>Profile</v-list-item-title>
          </v-list-item>

          <v-list-item
            prepend-icon="mdi-account-arrow-left"
            @click="logout"
          >
            <v-list-item-title>Logout</v-list-item-title>
          </v-list-item>
        </v-list-group>
      </v-list>

    </v-navigation-drawer>

    <!-- Main content area -->
    <v-main>
      <!-- Top bar with navigation links and hamburger button for sidebar toggle -->
      <v-app-bar app dense>
        <v-btn @click="sidebar.sidebar = !sidebar.sidebar" icon>
          <v-icon>mdi-menu</v-icon>
        </v-btn>
        <v-toolbar-title>{{title}}</v-toolbar-title>
      </v-app-bar>

      <!-- Page content -->
      <v-container fluid>
        <slot />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>

.v-list-group {
  --list-indent-size: 0px;
}


</style>
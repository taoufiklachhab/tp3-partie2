<script setup>
import AppNavigation from "./components/AppNavigation.vue";
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <AppNavigation />
    <main class="container mx-auto p-4">
      <RouterView />
    </main>
  </div>
</template>

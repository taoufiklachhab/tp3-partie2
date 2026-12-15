<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

function deconnexion() {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <nav class="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">

    <RouterLink to="/" class="text-xl font-bold hover:text-gray-300">
      Ludothèque
    </RouterLink>

    <div class="flex items-center gap-6">
      <RouterLink to="/" class="hover:text-gray-300">Catalogue</RouterLink>
      
      <template v-if="authStore.estConnecte">
        <RouterLink to="/emprunts" class="hover:text-gray-300">Mes emprunts</RouterLink>
        <RouterLink to="/profil" class="hover:text-gray-300">Profil</RouterLink>
        
        <RouterLink v-if="authStore.estAdmin" to="/admin" class="text-yellow-400 hover:text-yellow-300">
          Admin
        </RouterLink>
      </template>
    </div>

    <div class="flex items-center gap-4">

      <template v-if="authStore.estConnecte">
        <div class="flex items-center gap-2">
          <img 
            v-if="authStore.user?.avatar" 
            :src="authStore.user.avatar" 
            alt="Avatar" 
            class="w-8 h-8 rounded-full object-cover border-2 border-white"
          >
          <span class="text-sm font-medium">{{ authStore.user?.username }}</span>
        </div>
        <button 
          @click="deconnexion" 
          class="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700 transition"
        >
          Déconnexion
        </button>
      </template>

      <template v-else>
        <RouterLink to="/connexion" class="hover:text-gray-300">Connexion</RouterLink>
        <RouterLink to="/inscription" class="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 transition">
          Inscription
        </RouterLink>
      </template>
    </div>
  </nav>
</template>
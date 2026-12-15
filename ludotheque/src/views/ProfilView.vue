<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const router = useRouter()

const form = ref({
  first_name: '',
  last_name: '',
  email: '',
  avatar: ''
})

onMounted(async () => {
  await userStore.chargerProfil()
  if (userStore.profil) {
    form.value = {
      first_name: userStore.profil.first_name || '',
      last_name: userStore.profil.last_name || '',
      email: userStore.profil.email || '',
      avatar: userStore.profil.avatar || ''
    }
  }
})

async function sauvegarder() {
  await userStore.mettreAJour(form.value)
}

async function supprimerCompte() {
  const confirmation = confirm("Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.")
  if (!confirmation) return

  const succes = await userStore.supprimerCompte()
  if (succes) {
    router.push('/connexion')
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">Mon Profil</h1>

    <p v-if="userStore.chargement" class="text-center">Chargement...</p>
    
    <div v-else-if="userStore.profil" class="bg-white p-6 rounded shadow">
      
      <div class="mb-6 pb-6 border-b">
        <p class="text-sm text-gray-500">Pseudo</p>
        <p class="font-bold text-lg">{{ userStore.profil.username }}</p>
        <p class="text-sm text-gray-500 mt-2">Rôle</p>
        <p class="font-semibold">{{ userStore.profil.is_admin ? 'Administrateur' : 'Utilisateur' }}</p>
      </div>

      <p v-if="userStore.succes" class="text-green-600 bg-green-50 p-2 rounded mb-4">{{ userStore.succes }}</p>
      <p v-if="userStore.erreurs.global" class="text-red-600 bg-red-50 p-2 rounded mb-4">{{ userStore.erreurs.global }}</p>

      <form @submit.prevent="sauvegarder" novalidate>
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label class="block text-sm font-medium mb-1">Prénom</label>
            <input v-model="form.first_name" type="text" class="w-full border p-2 rounded" :class="{ 'border-red-500': userStore.erreurs.first_name }">
            <p v-if="userStore.erreurs.first_name" class="text-red-500 text-sm">{{ userStore.erreurs.first_name }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Nom</label>
            <input v-model="form.last_name" type="text" class="w-full border p-2 rounded" :class="{ 'border-red-500': userStore.erreurs.last_name }">
            <p v-if="userStore.erreurs.last_name" class="text-red-500 text-sm">{{ userStore.erreurs.last_name }}</p>
          </div>
        </div>

        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Email</label>
          <input v-model="form.email" type="email" class="w-full border p-2 rounded" :class="{ 'border-red-500': userStore.erreurs.email }">
          <p v-if="userStore.erreurs.email" class="text-red-500 text-sm">{{ userStore.erreurs.email }}</p>
        </div>

        <div class="mb-6">
          <label class="block text-sm font-medium mb-1">Avatar (URL)</label>
          <input v-model="form.avatar" type="text" class="w-full border p-2 rounded" :class="{ 'border-red-500': userStore.erreurs.avatar }">
          <p v-if="userStore.erreurs.avatar" class="text-red-500 text-sm">{{ userStore.erreurs.avatar }}</p>
        </div>

        <button type="submit" :disabled="userStore.chargement" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
          Enregistrer les modifications
        </button>
      </form>
    </div>

    <div class="mt-8 p-4 border border-red-200 bg-red-50 rounded">
      <h2 class="text-lg font-bold text-red-800 mb-2">Zone de danger</h2>
      <p class="text-sm text-red-600 mb-4">La suppression de votre compte est définitive et effacera toutes vos données (emprunts, profil).</p>
      <button @click="supprimerCompte" class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
        Supprimer mon compte
      </button>
    </div>
  </div>
</template>
<script setup>
import { onMounted } from 'vue'
import { useJeuxStore } from '../stores/jeux'
import { useAuthStore } from '../stores/auth'
import { useEmpruntsStore } from '../stores/emprunts' 
import JeuCard from '../components/JeuCard.vue'
import AppPagination from '../components/AppPagination.vue'
import { useRouter } from 'vue-router'

const jeuxStore = useJeuxStore()
const authStore = useAuthStore()
const router = useRouter()
const empruntsStore = useEmpruntsStore()

onMounted(() => {
  jeuxStore.chargerJeux()
})

async function emprunter(jeu) {
  if (!authStore.estConnecte) {
    router.push('/connexion')
    return
  }
  try {
    await empruntsStore.emprunter(jeu._id)
    alert("Emprunt réussi !")
    jeuxStore.chargerJeux() 
  } catch (e) {
    alert(empruntsStore.erreur || "Erreur lors de l'emprunt")
  }
}
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">Catalogue</h1>

    <div class="bg-white p-4 rounded shadow mb-6 flex flex-wrap gap-4 items-end">
      
      <div class="flex-grow min-w-[200px]">
        <label class="block text-sm font-medium mb-1">Recherche</label>
        <div class="relative">
          <input 
            v-model="jeuxStore.recherche"
            @input="jeuxStore.appliquerFiltres"
            type="text" 
            placeholder="Titre ou éditeur..."
            class="w-full border p-2 rounded pr-8"
          >
          <button 
            v-if="jeuxStore.recherche"
            @click="jeuxStore.reinitialiserRecherche"
            class="absolute right-2 top-2 text-gray-500 hover:text-red-500"
          >
            ✕
          </button>
        </div>
      </div>

      <div class="w-48">
        <label class="block text-sm font-medium mb-1">Catégorie</label>
        <select v-model="jeuxStore.categorie" @change="jeuxStore.appliquerFiltres" class="w-full border p-2 rounded">
          <option value="">Toutes</option>
          <option value="strategie">Stratégie</option>
          <option value="famille">Famille</option>
        </select>
      </div>

      <div class="w-32">
        <label class="block text-sm font-medium mb-1">Joueurs</label>
        <input 
          v-model="jeuxStore.joueurs" 
          @input="jeuxStore.appliquerFiltres"
          type="number" 
          min="1"
          placeholder="Ex: 2"
          class="w-full border p-2 rounded"
        >
      </div>
    </div>

    <p v-if="jeuxStore.chargement" class="text-center py-8">Chargement des jeux...</p>

    <p v-else-if="jeuxStore.erreur" class="text-red-600 text-center py-8">{{ jeuxStore.erreur }}</p>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <JeuCard 
        v-for="jeu in jeuxStore.jeux" 
        :key="jeu._id" 
        :jeu="jeu"
        @emprunter="emprunter"
      />
    </div>

    <p v-if="!jeuxStore.chargement && jeuxStore.jeux.length === 0" class="text-center text-gray-500 py-8">
      Aucun jeu trouvé.
    </p>

    <AppPagination 
      v-if="!jeuxStore.filtreActif"
      :page="jeuxStore.page" 
      :total-pages="jeuxStore.totalPages" 
      @changer-page="jeuxStore.changerPage"
    />
  </div>
</template>

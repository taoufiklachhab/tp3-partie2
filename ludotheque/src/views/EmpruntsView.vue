<script setup>
import { onMounted, computed, ref } from 'vue'
import { useEmpruntsStore } from '../stores/emprunts'
import EmpruntRow from '../components/EmpruntRow.vue'

const empruntsStore = useEmpruntsStore()
const filtre = ref('tous') // 'tous', 'en_cours', 'retourne'

onMounted(() => {
  empruntsStore.chargerEmprunts()
})

const empruntsFiltres = computed(() => {
  if (filtre.value === 'tous') return empruntsStore.emprunts
  return empruntsStore.emprunts.filter(e => e.statut === filtre.value)
})

const empruntsEnCours = computed(() => {
  return empruntsStore.emprunts.filter(e => e.statut === 'en_cours' || e.statut === 'en_retard').length
})
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <div class="flex justify-between items-end mb-6">
      <h1 class="text-3xl font-bold">Mes emprunts</h1>
      <span class="text-lg">
        {{ empruntsEnCours }} / 3 emprunts en cours
      </span>
    </div>

    <div v-if="empruntsEnCours >= 3" class="bg-orange-100 text-orange-800 p-3 rounded mb-4">
      Vous avez atteint la limite de 3 emprunts. Retournez un jeu pour en emprunter un autre.
    </div>

    <div class="flex gap-2 mb-6">
      <button 
        @click="filtre = 'tous'" 
        :class="filtre === 'tous' ? 'bg-blue-600 text-white' : 'bg-gray-200'"
        class="px-4 py-2 rounded"
      >
        Tous
      </button>
      <button 
        @click="filtre = 'en_cours'" 
        :class="filtre === 'en_cours' ? 'bg-blue-600 text-white' : 'bg-gray-200'"
        class="px-4 py-2 rounded"
      >
        En cours
      </button>
      <button 
        @click="filtre = 'retourne'" 
        :class="filtre === 'retourne' ? 'bg-blue-600 text-white' : 'bg-gray-200'"
        class="px-4 py-2 rounded"
      >
        Retournés
      </button>
    </div>

    <p v-if="empruntsStore.erreur" class="text-red-600 mb-4">{{ empruntsStore.erreur }}</p>
    <p v-if="empruntsStore.succes" class="text-green-600 mb-4">{{ empruntsStore.succes }}</p>

    <p v-if="empruntsStore.chargement" class="text-center py-8">Chargement...</p>
    
    <div v-else class="flex flex-col gap-4">
      <EmpruntRow 
        v-for="emprunt in empruntsFiltres" 
        :key="emprunt._id" 
        :emprunt="emprunt"
        @prolonger="empruntsStore.prolonger"
        @retourner="empruntsStore.retourner"
      />
      
      <p v-if="empruntsFiltres.length === 0" class="text-center text-gray-500 py-8">
        Aucun emprunt dans cette catégorie.
      </p>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiFetch } from '../services/api'
import { useAuthStore } from '../stores/auth'
import { useEmpruntsStore } from '../stores/emprunts'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const empruntsStore = useEmpruntsStore()

const jeu = ref(null)
const chargement = ref(true)
const erreur = ref(null)
const dejaEmprunte = ref(false)

async function chargerJeu(id) {
  chargement.value = true
  erreur.value = null
  dejaEmprunte.value = false
  
  try {
    const data = await apiFetch(`/api/jeux/${id}`)
    jeu.value = data

    if (authStore.estConnecte) {
      await empruntsStore.chargerEmprunts()
      dejaEmprunte.value = empruntsStore.emprunts.some(
        e => e.jeu._id === id && e.statut === 'en_cours'
      )
    }
  } catch (e) {
    erreur.value = "Jeu introuvable ou erreur serveur."
  } finally {
    chargement.value = false
  }
}

onMounted(() => {
  chargerJeu(route.params.id)
})

watch(() => route.params.id, (nouvelId) => {
  if (nouvelId) chargerJeu(nouvelId)
})

async function emprunter() {
  if (!authStore.estConnecte) {
    router.push('/connexion')
    return
  }
  try {
    await empruntsStore.emprunter(jeu.value._id)
    chargerJeu(jeu.value._id) 
    alert("Emprunt réussi !")
  } catch (e) {
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <p v-if="chargement" class="text-center py-8">Chargement...</p>
    <p v-else-if="erreur" class="text-red-600 text-center py-8">{{ erreur }}</p>

    <div v-else-if="jeu" class="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">

      <div class="md:w-1/3">
        <img :src="jeu.image" :alt="jeu.titre" class="w-full h-full object-cover">
      </div>

      <div class="p-6 md:w-2/3 flex flex-col">
        <h1 class="text-3xl font-bold mb-2">{{ jeu.titre }}</h1>
        <p class="text-gray-600 mb-4">
          Éditeur : <span class="font-semibold">{{ jeu.editeur?.nom }}</span> ({{ jeu.editeur?.pays }})
        </p>

        <div class="flex flex-wrap gap-2 mb-4">
          <span v-for="cat in jeu.categories" :key="cat._id" class="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
            {{ cat.nom }}
          </span>
        </div>

        <p class="mb-4">{{ jeu.description }}</p>

        <div class="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded">
          <div>
            <span class="block text-sm text-gray-500">Joueurs</span>
            <span class="font-bold">{{ jeu.joueurs_min }} à {{ jeu.joueurs_max }}</span>
          </div>
          <div>
            <span class="block text-sm text-gray-500">Durée</span>
            <span class="font-bold">{{ jeu.duree_minutes }} min</span>
          </div>
          <div>
            <span class="block text-sm text-gray-500">Âge</span>
            <span class="font-bold">{{ jeu.age_minimum }}+ ans</span>
          </div>
        </div>

        <p class="mb-4 font-semibold" :class="jeu.exemplaires_disponibles > 0 ? 'text-green-600' : 'text-red-600'">
          {{ jeu.exemplaires_disponibles > 0 ? `${jeu.exemplaires_disponibles} exemplaire(s) disponible(s)` : 'Non disponible' }}
        </p>

        <p v-if="empruntsStore.erreur" class="text-red-600 mb-4">{{ empruntsStore.erreur }}</p>

        <div class="mt-auto">
          <p v-if="dejaEmprunte" class="text-orange-600 font-semibold mb-2">
            Vous avez déjà emprunté ce jeu.
          </p>
          <button 
            @click="emprunter"
            :disabled="jeu.exemplaires_disponibles === 0 || dejaEmprunte"
            class="w-full bg-blue-600 text-white py-3 rounded text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ dejaEmprunte ? 'Déjà emprunté' : (jeu.exemplaires_disponibles === 0 ? 'Non disponible' : 'Emprunter ce jeu') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
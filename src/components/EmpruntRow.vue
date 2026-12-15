<script setup>
import { computed } from 'vue'

const props = defineProps({
  emprunt: { type: Object, required: true }
})

const emit = defineEmits(['prolonger', 'retourner'])

const joursInfo = computed(() => {
  if (props.emprunt.statut === 'retourne') return null
  
  const aujourdhui = new Date()
  const datePrevue = new Date(props.emprunt.date_retour_prevue)
  
  const diffTemps = datePrevue - aujourdhui
  const diffJours = Math.ceil(diffTemps / (1000 * 60 * 60 * 24))
  
  if (diffJours < 0) {
    return { texte: `${Math.abs(diffJours)} jour(s) de retard`, classe: 'text-red-600 font-bold' }
  }
  return { texte: `${diffJours} jour(s) restant(s)`, classe: 'text-green-600' }
})

const peutProlonger = computed(() => {
  return props.emprunt.statut === 'en_cours' && !props.emprunt.prolonge
})
</script>

<template>
  <div class="bg-white p-4 rounded shadow flex flex-col md:flex-row items-center gap-4 border-l-4"
       :class="emprunt.statut === 'en_retard' ? 'border-red-500 bg-red-50' : 'border-blue-500'">
    
    <img :src="emprunt.jeu.image" :alt="emprunt.jeu.titre" class="w-20 h-20 object-cover rounded">
    
    <div class="flex-grow">
      <h3 class="font-bold text-lg">{{ emprunt.jeu.titre }}</h3>
      <p class="text-sm text-gray-600">
        Emprunté le {{ new Date(emprunt.date_emprunt).toLocaleDateString('fr-CA') }}
      </p>
      <p class="text-sm text-gray-600">
        Retour prévu le {{ new Date(emprunt.date_retour_prevue).toLocaleDateString('fr-CA') }}
      </p>
      
      <div class="flex items-center gap-3 mt-1">
        <span class="text-xs px-2 py-1 rounded uppercase font-bold"
              :class="{
                'bg-blue-100 text-blue-800': emprunt.statut === 'en_cours',
                'bg-red-100 text-red-800': emprunt.statut === 'en_retard',
                'bg-gray-100 text-gray-800': emprunt.statut === 'retourne'
              }">
          {{ emprunt.statut.replace('_', ' ') }}
        </span>
        
        <span v-if="joursInfo" :class="joursInfo.classe" class="text-sm font-semibold">
          {{ joursInfo.texte }}
        </span>
      </div>
      
      <p v-if="emprunt.prolonge" class="text-xs text-orange-500 mt-1">Déjà prolongé une fois</p>
    </div>

    <div class="flex flex-col gap-2 min-w-[120px]">
      <button 
        v-if="emprunt.statut !== 'retourne'"
        @click="emit('prolonger', emprunt._id)"
        :disabled="!peutProlonger"
        class="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Prolonger
      </button>
      
      <button 
        v-if="emprunt.statut !== 'retourne'"
        @click="emit('retourner', emprunt._id)"
        class="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
      >
        Retourner
      </button>
    </div>
  </div>
</template>
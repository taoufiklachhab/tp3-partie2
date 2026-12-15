<script setup>
import AvisResume from "./AvisResume.vue";

defineProps({
  jeu: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["emprunter"]);
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col"
  >
    <img :src="jeu.image" :alt="jeu.titre" class="w-full h-48 object-cover" />

    <div class="p-4 flex flex-col flex-grow">
      <h2 class="text-lg font-bold mb-1">{{ jeu.titre }}</h2>
      <p class="text-gray-600 text-sm mb-2">{{ jeu.editeur?.nom }}</p>

      <AvisResume
        :note="jeu.note_moyenne || 0"
        :nb-avis="jeu.nb_avis || 0"
        class="mb-2"
      />

      <div class="flex flex-wrap gap-1 mb-2">
        <span
          v-for="cat in jeu.categories"
          :key="cat._id"
          class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
        >
          {{ cat.nom }}
        </span>
      </div>

      <p class="text-sm text-gray-700 mb-1">
        {{ jeu.joueurs_min }} à {{ jeu.joueurs_max }} joueurs
      </p>
      <p class="text-sm text-gray-700 mb-1">
        {{ jeu.duree_minutes }} min · {{ jeu.age_minimum }}+ ans
      </p>

      <p
        class="text-sm font-semibold mb-3"
        :class="
          jeu.exemplaires_disponibles > 0 ? 'text-green-600' : 'text-red-600'
        "
      >
        {{
          jeu.exemplaires_disponibles > 0
            ? `${jeu.exemplaires_disponibles} exemplaire(s) disponible(s)`
            : "Non disponible"
        }}
      </p>

      <div class="mt-auto flex gap-2">
        <RouterLink
          :to="`/jeux/${jeu._id}`"
          class="flex-1 text-center bg-gray-200 text-gray-800 px-3 py-2 rounded hover:bg-gray-300 text-sm"
        >
          Détails
        </RouterLink>
        <button
          @click="emit('emprunter', jeu)"
          :disabled="jeu.exemplaires_disponibles === 0"
          class="flex-1 bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          Emprunter
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  note: { type: Number, default: 0 },
  nbAvis: { type: Number, default: 0 }
})

const noteFormatee = computed(() => props.note.toFixed(1).replace('.', ','))
</script>

<template>
  <span :aria-label="nbAvis ? `Note ${noteFormatee} sur 5, ${nbAvis} avis` : 'Aucun avis'">
    <template v-if="nbAvis > 0">{{ noteFormatee }} ({{ nbAvis }} avis)</template>
    <template v-else>Aucun avis</template>
  </span>
</template>
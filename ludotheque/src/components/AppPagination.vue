<script setup>
defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true }
})

const emit = defineEmits(['changer-page'])
</script>

<template>
  <div class="flex justify-center gap-2 mt-8">
    <button 
      @click="emit('changer-page', page - 1)" 
      :disabled="page <= 1"
      class="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
    >
      Précédent
    </button>
    
    <span class="px-4 py-2">Page {{ page }} / {{ totalPages }}</span>
    
    <button 
      @click="emit('changer-page', page + 1)" 
      :disabled="page >= totalPages"
      class="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
    >
      Suivant
    </button>
  </div>
</template>
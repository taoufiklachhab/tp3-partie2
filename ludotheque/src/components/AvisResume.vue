<script setup>
    defineProps({

        note: { type: Number, required: true },
        nbAvis: { type: Number, required: true },
    })

</script>

<template>
    <div class="flex items-center justify-center gap-4">
        <span class="px-4 py-2">Avis: {{ note }} / {{ nbAvis }}</span>
    </div>
</template>
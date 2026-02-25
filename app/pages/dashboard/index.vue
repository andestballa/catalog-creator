<script setup lang="ts">
const value = ref(null)
</script>

<template>
  <UFileUpload :dropzone="false" class="w-96 h-48 flex flex-col justify-center items-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:border-blue-500 cursor-pointer" />
</template>
<template>
  <UContainer class="py-10">
    <UCard>
      <template #header>
        <h1 class="text-xl font-bold italic">Create New Catalog</h1>
      </template>

      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <UFormGroup label="Catalog Name">
            <UInput v-model="state.name" placeholder="Summer Collection" />
          </UFormGroup>
          <UFormGroup label="Rows Per Page">
            <UInput v-model.number="state.rows_per_page" type="number" />
          </UFormGroup>
          <UFormGroup label="Cols Per Page">
            <UInput v-model.number="state.columns_per_page" type="number" />
          </UFormGroup>
        </div>

        <div 
          class="border-2 border-dashed border-gray-300 p-12 rounded-xl text-center hover:border-primary cursor-pointer"
          @dragover.prevent @drop.prevent="handleDrop" @click="triggerInput"
        >
          <UIcon name="i-lucide-upload-cloud" class="w-10 h-10 mx-auto mb-2 text-gray-400" />
          <p v-if="!file" class="text-sm">Drag CSV here or click to browse</p>
          <p v-else class="text-primary font-bold">Selected: {{ file.name }}</p>
          <input type="file" ref="fileInput" class="hidden" accept=".csv" @change="handleFile" />
        </div>

        <UButton block size="lg" color="black" :loading="loading" @click="upload">
          Generate Catalog
        </UButton>
      </div>
    </UCard>
  </UContainer>
</template>

<script setup>
import Papa from 'papaparse'

const file = ref(null)
const fileInput = ref(null)
const loading = ref(false)
const state = ref({ name: '', rows_per_page: 4, columns_per_page: 3 })

const triggerInput = () => fileInput.value.click()
const handleFile = (e) => file.value = e.target.files[0]
const handleDrop = (e) => file.value = e.dataTransfer.files[0]

const upload = () => {
  if (!file.value || !state.value.name) return alert('Fill all fields!')
  loading.value = true

  Papa.parse(file.value, {
    header: true,
    skipEmptyLines: true,
    complete: async (results) => {
      try {
        await $fetch('/api/catalog/create', {
          method: 'POST',
          body: { ...state.value, items: results.data }
        })
        alert('Catalog Created Successfully!')
      } catch (err) {
        alert('Upload failed. Check console.')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>
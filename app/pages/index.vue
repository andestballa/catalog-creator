<template>
    <div class="flex flex-col gap-4 m-4 max-w-4xl mx-auto">
        <div class="text-xl my-4">
            Catalog Creator
        </div>

        <ul class="list-disc">
            <li class="m-4">Dashboard that creates catalogs</li>
            <li>Features</li>
            <li>Drag and drop csv file with selected format</li>
            <li>Create catalog from this csv file</li>
            <li>Catalog will have pages, and will also have sizes for each row (Meaning in a page it will have a grid
                that will have the row data resized to fit the grid correctly)</li>
            <li>After submission this will create a catalog row in the db, which when navigated to will show the catalog
                pages with a back and forward button to navigate the pages</li>
        </ul>

        <section>
            <h2 class="text-xl my-4 text-blue-800">List of catalogs</h2>
            <p v-for="catalog in catalogs" :key="catalog.id">
                {{ catalog.title }}
            </p>
        </section>
    </div>
</template>

<script setup lang="ts">

useHead({
    title: "Catalog Creator"
})

const api = useCatalogApi()
const config = useRuntimeConfig()
// Check here if you set correctly the db url, it will show up in the terminal
console.log({
    url: config.databaseUrl
})
const catalogs = await api.listCatalogs()

</script>

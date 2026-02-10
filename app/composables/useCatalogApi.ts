export const useCatalogApi = () => {
    const listCatalogs = async () => {

        const { data, error, status } = await useFetch("/api/catalog/list")

        if (error.value) {
            // Handle better
            return []
        }

        if (status.value == 'error') {
            return []
        }

        return data.value
    }

    return {
        listCatalogs,
    }

}
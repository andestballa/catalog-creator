export interface Catalog {
    id: number
    title: string
    items: CatalogItem[]
}
// TODO to be changed potentially
export interface CatalogItem {
    id: number
    title: string
    image: string
    link: string
    price: number
}
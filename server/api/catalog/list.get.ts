import { Catalog } from "~~/shared/types/catalog";

export default defineEventHandler((event) => {

    const data: Catalog[] = [
        { id: 1, title: "Catalog 1", items: [] },
        { id: 2, title: "Catalog 2", items: [] },
    ]

    return data;
});

import { useEffect, useState } from "react";
import { client } from "../../lib/sanity"

export function useImages(fetchQuery) {

    const [images, setImages] = useState([]);

    useEffect(() => {
        async function fetchImages() {
            const data = await client.fetch(fetchQuery);
            setImages(data?.images || []);
        }

        fetchImages();
    }, [fetchQuery]);

    return images
}
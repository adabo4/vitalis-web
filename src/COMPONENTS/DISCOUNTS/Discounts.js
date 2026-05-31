import "./discounts.css";
import useScrollIn from "../helpers/useScrollIn";
import { useEffect, useState } from "react";
import { client, discountsQuery } from "../../lib/sanity";
import { urlFor } from "../../lib/image"


export default function Discounts() {
    const addToRefs = useScrollIn();

    const [images, setImages] = useState([]);

    useEffect(() => {
        async function fetchDiscounts() {
            const data = await client.fetch(discountsQuery);
            setImages(data?.images || []);
        }

        fetchDiscounts();
    }, []);

    return (
        <section
            className="discounts-section"
            id="discounts"
            aria-labelledby="discounts-heading"
        >
            <div className="discounts-inner">
                <header className="discounts-header">
                    <h2 id="discounts-heading" className="discounts-title">
                        AKTUÁLNE ZĽAVY
                    </h2>
                </header>

                <ul className="discounts-list">
                    {images.map((item, index) => {
                        const imageUrl = urlFor(item).width(500).height(500).url();

                        return (

                            <li
                                key={item._key || index}
                                ref={addToRefs}
                                className="discounts-item slide-in"
                            >
                                <a
                                    href={imageUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="discounts-link"
                                    aria-label={`Otvoriť zľavu v novom okne: ${item.alt}`}
                                >
                                    <img
                                        src={imageUrl}
                                        alt={item.alt || `Zľava ${index + 1}`}
                                        className="discounts-image"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </a>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    );
}
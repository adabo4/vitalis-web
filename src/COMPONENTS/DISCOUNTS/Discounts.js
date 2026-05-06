import "./discounts.css";
import discountsimg from "./discountsimg";
import useScrollIn from "../helpers/useScrollIn";

export default function Discounts() {
    const addToRefs = useScrollIn();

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
                    {discountsimg.map((item, index) => (
                        <li
                            key={item.id || index}
                            ref={addToRefs}
                            className="discounts-item slide-in"
                        >
                            <a
                                href={item.image}
                                target="_blank"
                                rel="noreferrer"
                                className="discounts-link"
                                aria-label={`Otvoriť zľavu v novom okne: ${item.alt}`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.alt}
                                    className="discounts-image"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
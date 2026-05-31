import "./news.css";
import useScrollIn from "../helpers/useScrollIn";
import { PortableText } from "@portabletext/react";
import { client, newsQuery } from "../../lib/sanity";
import { useEffect, useState } from "react";
import { urlFor } from "../../lib/image";

export default function News() {
    const addToRefs = useScrollIn();
    const [news, setNews] = useState([])

    useEffect(() => {
        async function fetchNews() {
            const data = await client.fetch(newsQuery);
            setNews(data || [])
        }
        fetchNews()
    }, [])

    return (
        <section
            className="news-section"
            id="news"
            aria-labelledby="news-heading"
        >
            <div className="news-inner">
                <header className="news-header">
                    <h2 id="news-heading" className="news-title">
                        AKTUALITY
                    </h2>
                </header>

                {/* <article
                    ref={addToRefs}
                    className="news-item slide-in"
                    aria-label="Aktuálna novinka o promo akcii"
                >
                    <p className="news-text">
                        Dňa <time dateTime="2026-04-27"><strong>18.05.2026</strong></time> od{" "}
                        <time dateTime="10:00">10:00</time> do{" "}
                        <time dateTime="16:00">16:00</time> hod. bude v Dermocentre
                        Vitalis prebiehať promo akcia na kozmetiku <strong>Avène</strong>,{" "}
                        <strong>A-Derma</strong>, <strong>Ducray</strong> a{" "}
                        <strong>Klorane</strong>, spojená s diagnostikou pleti.
                        Samozrejmosťou budú aj zľavy na každý jeden produkt.
                    </p>
                </article> */}

                {news.map((item) => {
                    const imageUrl = item.image ? urlFor(item.image).url() : null;
                    return (
                        <>
                            <article
                                ref={addToRefs}
                                key={item._id}
                                className="article slide-in"
                                aria-label="Aktuálna novinka o promo akcii"
                            >
                                <PortableText
                                    value={item.text}
                                    components={{
                                        block: {
                                            normal: ({ children }) => (
                                                <p className="news-item news-text">
                                                    {children}
                                                </p>
                                            ),
                                        },
                                    }}
                                />
                                {
                                    imageUrl && (
                                        <img
                                            src={imageUrl}
                                            alt={item.title || "Aktualita"}

                                            loading="lazy"
                                            decoding="async"
                                        />
                                    )
                                }
                            </article>
                        </>
                    )
                })}

            </div>
        </section >
    );
}
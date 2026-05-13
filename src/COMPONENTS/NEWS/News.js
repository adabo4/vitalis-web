import "./news.css";
import useScrollIn from "../helpers/useScrollIn";
import TereziaCompany from "./TereziaCompany"

export default function News() {
    const addToRefs = useScrollIn();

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

                <article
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
                </article>

                <TereziaCompany></TereziaCompany>
            </div>
        </section>
    );
}
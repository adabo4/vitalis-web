import "./aboutus.css";
import onas from "../img/front_office_comp.webp";
import { HashLink } from "react-router-hash-link";
import useScrollIn from "../helpers/useScrollIn";

export default function AboutUs() {
    const addToRefs = useScrollIn();

    const trackClick = () => {
        window.gtag("event", "link_click", {
            event_category: "Navigation",
            event_label: "Letak Link Clicked",
        });
    };

    return (
        <section
            className="about-container"
            id="onas"
            aria-labelledby="about-us-heading"
        >
            <header className="about-header">
                <h2 id="about-us-heading" className="about-us-title">
                    O nás
                </h2>
            </header>

            <div className="about-box">
                <article className="about-left">
                    <div ref={addToRefs} className="left-text slide-right">
                        <p>
                            Nájdete u nás široký sortiment liekov na lekársky predpis,
                            voľnopredajných liekov, výživových doplnkov, zdravotníckych
                            pomôcok či lekárenskej kozmetiky.
                        </p>
                        <p>
                            Naša ponuka liekov a doplnkov je neustále aktualizovaná, aby sme
                            vedeli uspokojiť čo najväčší okruh pacientov.
                        </p>
                    </div>

                    <figure className="about-image">
                        <img src={onas} alt="Interiér lekárne Vitalis v Trnave" />
                    </figure>
                </article>

                <div className="about-right">
                    <article ref={addToRefs} className="right1 slide-in">
                        <p>
                            Ako jediní v širokom okolí máme pre Vás k dispozícii prírodné
                            prípravky tibetskej medicíny značky EPAM, či unikátne produkty
                            Dedka Kořenářa, akými sú bylinné tekuté koncentráty, oleje, kaše i
                            masti.
                        </p>
                        <p>
                            Keďže sa tesne v našej blízkosti nachádzajú ambulancie
                            diabetológie a endokrinológie, prispôsobili sme lieky a produkty
                            aj tak, aby sme mohli ihneď vyhovieť požiadavkám pacientov, ktorí
                            ich navštevujú.
                        </p>
                    </article>

                    <article ref={addToRefs} className="right2 slide-left">
                        <p>
                            Ak Vás zaujímajú akcie, môžete nahliadnuť do{" "}
                            <HashLink
                                to="/letak#letak"
                                onClick={trackClick}
                                smooth
                                offset={50}
                                duration={500}
                                scroll={(el) =>
                                    el.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start",
                                    })
                                }
                            >
                                letáka Partner
                            </HashLink>
                            , ktorý Vám prináša atraktívne zľavy na každý mesiac. Okrem toho
                            Vás prostredníctvom stránky a sociálnych sietí budeme pravidelne
                            informovať aj o iných prebiehajúcich akciách na kozmetiku a
                            doplnkový sortiment.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
}
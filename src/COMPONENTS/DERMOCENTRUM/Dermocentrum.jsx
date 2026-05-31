// import './dermocentrum.css'
// import dermo1 from '../img/back_office_comp.jpg'
// import useScrollIn from '../helpers/useScrollIn'

// export default function Dermocentrum() {
//     const options = {
//         rootMargin: "0px 0px -50px 0px",
//         threshold: .25
//     }
//     const addToRefs = useScrollIn(options);
//     return (
//         <>
//             <div className='dermo-container' id='dermocentrum'>
//                 <div className='dermo-box'>
//                     <div className='dermo-top'>
//                         <div className='dermo-left'>
//                             <p ref={addToRefs} className='left-h3 slide-in'>
//                                 Trápia Vás vrásky, akné či pocit suchej pokožky ?
//                                 <br /> Zamierte do nášho Dermocentra, kde Vašej pleti
//                                 pomôžeme nájsť tie správne kozmetické prípravky na mieru.
//                             </p>

//                             <h4 ref={addToRefs} className='slide-up'>
//                                 Čo je DERMOKOZMETIKA?
//                             </h4>

//                             <p ref={addToRefs} className='left-p slide-right'>
//                                 Dermokozmetika predstavuje špecifickú kategóriu produktov starostlivosti o pleť, ktorá spĺňa náročné požiadavky farmaceutického priemyslu.
//                                 Produkty sú vyrábané v spolupráci <br /> s odborníkmi na starostlivosť o pleť (dermatológmi, pediatrami, oftalmológmi <br /> a farmaceutmi) a vyznačujú sa vysokou účinnosťou a bezpečnosťou
//                                 potvrdenou klinickými skúškami.
//                             </p>
//                         </div>

//                         <img ref={addToRefs} className='scale-up' src={dermo1} alt='Dermocentrum Lekárne Vitalis v Trnave.'></img>


//                         {/* <div className="photoBox">
//                         </div> */}




//                     </div>

//                     <div className='dermo-footer'>
//                         <p ref={addToRefs} className='slide-right'> Z pohoria Cévennes prúdi VODA Z TERMÁLNEHO PRAMEŇA <b>AVÈNE</b> cez najhlbšie a najstaršie dolomitové skaly na Zemi, kde je naplnená minerálmi
//                             a jedinečnou mikroflórou: Aqua Dolomiae. Už viac ako 275 rokov sa voda používa na upokojenie a liečbu kožných ochorení.
//                             Nachádza sa v každom produkte Avéne a je klinicky dokázané, že prospieva rôznym kožným indikáciám, od akné až po atopickú pokožku, a upokojuje aj tú najcitlivejšiu pokožku.
//                         </p>
//                         <p ref={addToRefs} className='slide-up'>
//                             <b>BIODERMA</b> je značka založená na princípe ekobiológie a biológie. Tento inovatívny <br /> a priekopnícky vedecký prístup považuje pokožku <br /> za živý ekosystém, ktorý neustále prichádza <br /> do kontaktu s okolitým prostredím, tým pádom je jeho prírodné
//                             mechanizmy potrebné chrániť a zachovať.
//                         </p>
//                         <p ref={addToRefs} className='slide-left'>
//                             Tajomstvo účinku prípravkov <b>Vichy</b> je práve termálna voda. Pochádza priamo z hlbín francúzskych sopiek v regióne Auvergne. Sopečná voda Vichy je bohatá na 15 účinných minerálov, ktoré posilňujú kožnú bariéru a pomáhajú ju chrániť pred expozičnými faktormi, akými sú
//                             slnečné lúče, znečistenie a stres. Táto rôznorodá zmes vzácnych minerálov má klinicky preukázané posilňujúce, regeneračné a antioxidačné účinky na pokožku.
//                         </p>
//                     </div>
//                     <div className="brands-container">
//                         <div className='brands-title'>
//                             <h2>NAŠE ZNAČKY</h2>
//                         </div>
//                     </div>
//                 </div>
//             </div>


//         </>
//     )
// }

import "./dermocentrum.css";
import dermo1 from "../img/back_office_comp.webp";
import useScrollIn from "../helpers/useScrollIn";

export default function Dermocentrum() {
    const options = {
        rootMargin: "0px 0px -50px 0px",
        threshold: 0.25,
    };

    const addToRefs = useScrollIn(options);

    return (
        <section
            className="dermo-container"
            id="dermocentrum"
            aria-labelledby="dermocentrum-title"
        >
            <div className="dermo-box">
                <header className="dermo-top">
                    <div className="dermo-left">
                        <h2
                            id="dermocentrum-title"
                            ref={addToRefs}
                            className="left-h3 slide-in"
                        >
                            Dermocentrum
                        </h2>

                        <p ref={addToRefs} className="slide-in">
                            Trápia vás vrásky, akné či pocit suchej pokožky? Zamierte do nášho
                            dermocentra, kde vám pomôžeme nájsť vhodné kozmetické prípravky na
                            mieru.
                        </p>

                        <h3 ref={addToRefs} className="slide-up">
                            Čo je dermokozmetika?
                        </h3>

                        <p ref={addToRefs} className="left-p slide-right">
                            Dermokozmetika predstavuje špecifickú kategóriu produktov
                            starostlivosti o pleť, ktorá spĺňa náročné požiadavky
                            farmaceutického priemyslu. Produkty sa vyrábajú v spolupráci s
                            odborníkmi na starostlivosť o pleť, ako sú dermatológovia,
                            pediatri, oftalmológovia a farmaceuti, a vyznačujú sa vysokou
                            účinnosťou a bezpečnosťou potvrdenou klinickými skúškami.
                        </p>
                    </div>

                    <figure className="dermo-image-wrapper">
                        <img
                            ref={addToRefs}
                            className="scale-up"
                            src={dermo1}
                            alt="Interiér dermocentra Lekárne Vitalis v Trnave."
                        />
                    </figure>
                </header>

                <section
                    className="dermo-footer"
                    aria-labelledby="dermo-brands-info-title"
                >
                    <h3 id="dermo-brands-info-title" className="sr-only">
                        Informácie o dermokozmetických značkách
                    </h3>

                    <article ref={addToRefs} className="slide-right">
                        <h4>Avène</h4>
                        <p>
                            Z pohoria Cévennes prúdi voda z termálneho prameňa <strong>Avène</strong>{" "}
                            cez hlboké dolomitové skaly, kde sa obohacuje o minerály a
                            jedinečnú mikroflóru Aqua Dolomiae. Už viac ako 275 rokov sa táto
                            voda používa na upokojenie a liečbu kožných ochorení. Nachádza sa
                            v každom produkte Avène a je klinicky dokázané, že prospieva
                            rôznym typom kožných problémov, od akné až po atopickú pokožku, a
                            upokojuje aj veľmi citlivú pleť.
                        </p>
                    </article>

                    <article ref={addToRefs} className="slide-up">
                        <h4>Bioderma</h4>
                        <p>
                            <strong>Bioderma</strong> je značka založená na princípe
                            ekobiológie a biológie. Tento inovatívny vedecký prístup vníma
                            pokožku ako živý ekosystém, ktorý je neustále v kontakte s
                            okolitým prostredím. Preto je dôležité chrániť a zachovávať jej
                            prirodzené mechanizmy.
                        </p>
                    </article>

                    <article ref={addToRefs} className="slide-left">
                        <h4>Vichy</h4>
                        <p>
                            Tajomstvo účinku prípravkov <strong>Vichy</strong> spočíva v
                            termálnej vode z hlbín francúzskych sopiek v regióne Auvergne.
                            Sopečná voda Vichy je bohatá na 15 účinných minerálov, ktoré
                            posilňujú kožnú bariéru a pomáhajú ju chrániť pred slnečným
                            žiarením, znečistením aj stresom. Táto zmes minerálov má klinicky
                            preukázané posilňujúce, regeneračné a antioxidačné účinky na
                            pokožku.
                        </p>
                    </article>
                </section>

                <section
                    className="brands-container"
                    aria-labelledby="brands-title"
                >
                    <div className="brands-title">
                        <h3 id="brands-title">Naše značky</h3>
                    </div>
                </section>
            </div>
        </section>
    );
}
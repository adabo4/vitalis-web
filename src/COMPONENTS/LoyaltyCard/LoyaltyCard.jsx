// import './loyaltycard.css'
// import cardimgFront from '../img/kartickaof2-min.jpg'
// import cardimgBack from '../img/karticka_2_comp.png'
// import { BsFillExclamationDiamondFill } from 'react-icons/bs'
// import useScrollIn from '../helpers/useScrollIn'

// export default function LoyaltyCard() {
//     const options = {
//         rootMargin: "-50px 0px 0px 0px",
//         threshold: .5
//     }
//     const addToRefs = useScrollIn(options);
//     return (
//         <div className='loyalty__card-container'>
//             <div className='loyalty__card-box'>
//                 <div ref={addToRefs} className='loyalty__card-left slide-right'>
//                     <div className='loyalty__card-info'>
//                         <h2><BsFillExclamationDiamondFill /></h2>
//                         <p>Pri nákupe u nás môžete ušetriť aj uplatnením zľavy <br /> s našou vernostnou kartičkou.</p>
//                     </div>
//                     <div className='loyalty__card-info'>
//                         <h2><BsFillExclamationDiamondFill /></h2>
//                         <p> Registrácia na jej získanie prebieha rýchlo a ľahko, <br /> využite túto možnosť ešte dnes!</p>
//                     </div>
//                 </div>

//                 <div className='loyalty__card-right'>
//                     <div className='loyalty__card-images'>
//                         <img
//                             ref={addToRefs}
//                             className="rotate"
//                             src={cardimgFront}
//                             alt='Vernostná karta Lekáreň Vitalis - predná strana'
//                             title='Vernostná karta Lekáreň Vitalis - zbierajte body za každý nákup'
//                         />
//                         <img
//                             ref={addToRefs}
//                             className='rotate'
//                             src={cardimgBack}
//                             alt='Vernostná karta Lekáreň Vitalis - zadná strana s podmienkami'
//                             title='Vernostná karta Lekáreň Vitalis - zadná strana s informáciami o bodoch'
//                         />
//                     </div>
//                     <ul ref={addToRefs} className='slide-up'>
//                         <li>S vernostnou kartou zbierate body za každý nákup.</li>
//                         <li>Nazbierané body viete uplatniť na všetky produkty okrem liekov vydávaných na predpis.</li>
//                     </ul>
//                 </div>
//             </div>
//         </div>
//     )
// }

import './loyaltycard.css'
import cardimgFront from '../img/kartickaof2-min.jpg'
import cardimgBack from '../img/karticka_2_comp.png'
import { BsFillExclamationDiamondFill } from 'react-icons/bs'
import useScrollIn from '../helpers/useScrollIn'

export default function LoyaltyCard() {
    const options = {
        rootMargin: '-50px 0px 0px 0px',
        threshold: 0.5
    }

    const addToRefs = useScrollIn(options)

    return (
        <section className='loyalty-container' aria-labelledby='loyalty-title'>
            <div className='loyalty-box'>
                <div ref={addToRefs} className='loyalty-left slide-right'>
                    <header className='loyalty-header'>
                        <h2 id='loyalty-title'>Vernostná kartička</h2>
                    </header>

                    <ul className='loyalty-benefits'>
                        <li className='loyalty-item'>
                            <BsFillExclamationDiamondFill aria-hidden='true' focusable='false' />
                            <p>
                                Pri nákupe u nás môžete ušetriť aj uplatnením zľavy
                                s našou vernostnou kartičkou.
                            </p>
                        </li>

                        <li className='loyalty-item'>
                            <BsFillExclamationDiamondFill aria-hidden='true' focusable='false' />
                            <p>
                                Registrácia na jej získanie prebieha rýchlo a ľahko,
                                využite túto možnosť ešte dnes!
                            </p>
                        </li>
                    </ul>
                </div>

                <div className='loyalty-right'>
                    <div className='loyalty-images'>
                        <figure>
                            <img
                                ref={addToRefs}
                                className='rotate'
                                src={cardimgFront}
                                alt='Vernostná karta Lekáreň Vitalis – predná strana'
                                title='Vernostná karta Lekáreň Vitalis – zbierajte body za každý nákup'
                            />
                        </figure>

                        <figure>
                            <img
                                ref={addToRefs}
                                className='rotate'
                                src={cardimgBack}
                                alt='Vernostná karta Lekáreň Vitalis – zadná strana s podmienkami'
                                title='Vernostná karta Lekáreň Vitalis – zadná strana s informáciami o bodoch'
                            />
                        </figure>
                    </div>

                    <section aria-labelledby='loyalty-rules-title'>
                        <h3 id='loyalty-rules-title' className='sr-only'>
                            Výhody a podmienky vernostnej kartičky
                        </h3>

                        <ul ref={addToRefs} className='slide-up'>
                            <li>S vernostnou kartou zbierate body za každý nákup.</li>
                            <li>
                                Nazbierané body viete uplatniť na všetky produkty okrem
                                liekov vydávaných na predpis.
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </section>
    )
}
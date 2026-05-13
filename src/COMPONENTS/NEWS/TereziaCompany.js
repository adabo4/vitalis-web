import useScrollIn from '../helpers/useScrollIn'
import tereziaimg from "../img/terezia.jpg"

function TereziaCompany() {
    const addToRefs = useScrollIn()
    return (
        <article className='terezia '>
            <p ref={addToRefs} className='slide-in news-item news-text'>Príďte na špeciálnu promo akciu <strong>TEREZIA COMPANY - 19.05.2026</strong> od 9:30 - 15:00,
                kde objavíte prírodné produkty pre Vaše zdravie a krásu!
                Získajte odborné poradenstvo a výhodné zľavy na produkty.
                Terezia Company je český výrobca prírodných doplnkov stravy zo zdraviu prospešných húb a rastlín bez konzervačných látok.
            </p>
            <img src={tereziaimg} alt="Terezia Company" />
        </article>
    )
}

export default TereziaCompany

import './contactbonus.css'
import { FaPills } from 'react-icons/fa'
import { FaHeartbeat } from 'react-icons/fa'
import { FaMortarPestle } from 'react-icons/fa'
import useScrollIn from '../helpers/useScrollIn'
import { Link } from 'react-router-dom'

const ContactBonus = () => {
  const addToRefs = useScrollIn();
  return (
    <section className='contact-container' aria-labelledby="contact-bonus-heading">
      <h2 id="contact-bonus-heading" className="sr-only">
        Výhody a doplnkové informácie lekárne
      </h2>
      <div className='post-cont'>
        <article ref={addToRefs} className='special-p slide-in' aria-labelledby="bonus-availability-heading" >
          <div className="bonus-icon" aria-hidden="true">
            <FaPills />
          </div>
          <h3 id="bonus-availability-heading" className="sr-only">
            Overenie dostupnosti lieku
          </h3>
          <p>
            Overte si dostupnosť Vášho lieku telefonicky alebo si ho rovno rezervujte cez <Link to='https://sietzdravia.sk/' target="_blank" rel="noopener noreferrer">Sieť zdravia</Link>.
            Spravíme všetko, čo je v našich silách, aby sme Vám ho zabezpečili.
          </p>
        </article>

        <article ref={addToRefs} className='info-box slide-in' aria-labelledby="bonus-help-heading">
          <div className="bonus-icon" aria-hidden="true">
            <FaHeartbeat />
          </div>
          <h3 id="bonus-help-heading" className="sr-only">
            Pomoc pri akútnych a chronických problémoch
          </h3>
          <p>
            V prípade akútneho <br /> i chronického problému sme tu pre Vás, aby sme Vám ponúkli pomoc rýchlo a spoľahlivo.
          </p>
        </article>

        <article ref={addToRefs} className='info-box slide-in' aria-labelledby="bonus-products-heading">
          <div className="bonus-icon" aria-hidden="true">
            <FaMortarPestle />
          </div>
          <h3 id="bonus-products-heading" className="sr-only">
            Jedinečné prípravky v ponuke
          </h3>
          <p>
            Objavte jedinečné prípravky tibetskej medicíny EPAM či Dedka Korenára iba u nás v lekárni Vitalis.
          </p>
        </article>
      </div>
    </section>
  )
}

export default ContactBonus
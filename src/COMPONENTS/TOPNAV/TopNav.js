import React from 'react'
import './topNav.css'
import { BsFillTelephoneFill, BsStopwatch } from 'react-icons/bs'

export default function TopNav() {
  return (
    <div
      className='top-nav'
      role='complementary'
      aria-label='Základné kontaktné informácie a otváracie hodiny'
    >
      <p className='hours'>
        <BsStopwatch aria-hidden='true' focusable='false' />
        <span className='sr-only'>Otváracie hodiny: </span>
        <span aria-label='Pondelok až Piatok, od 8:00 do 17:00'>
          Pondelok-Piatok<br />
          8:00 - 17:00
        </span>
      </p>

      <p className='contact'>
        <a
          href='tel:+421335936043'
          aria-label='Zavolať na číslo 033 593 60 43'
        >
          <BsFillTelephoneFill aria-hidden='true' focusable='false' />
          <span className='sr-only'>Telefón: </span>
          <span>tel: 033/593 60 43</span>
        </a>
      </p>
    </div>
  )
}


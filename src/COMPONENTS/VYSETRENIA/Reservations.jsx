import React from "react";
import dataReservations from "./dataReservations.json";
import Card from "./Card";
import "./reservations.css";
import "./card.css";
import { useLocation } from "react-router-dom";

export default function Reservations() {
  const location = useLocation();
  const pathway = location.pathname;

  return (
    <>
      <section
        className="reservations-container"
        id="appointments"
        aria-labelledby="reservations-heading"
      >
        <header className="reservations-header">
          <h1 id="reservations-heading" className="headline">
            Starostlivosť <span className="highlight">na mieru.</span>
          </h1>

          <p className="reservations-text">
            Priamo v našej lekárni vám pomocou profesionálnych prístrojov
            zmeriame hladinu cukru v krvi aj krvný tlak.
          </p>
        </header>

        <div className="cards-container">
          {dataReservations.reservations.map((reservation, index) => (
            <li key={reservation.heading ?? index} className="cards-item">
              <Card
                heading={reservation.heading}
                about={reservation.about}
                timeStamp={reservation.timeStamp}
                price={reservation.price}
                text={reservation.text}
                bgImg={reservation.bgImg}
                pathway={pathway}
              />
            </li>
          ))}
        </div>
      </section>
    </>
  );
}

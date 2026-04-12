import React from 'react'
import { Link } from 'react-router-dom'
import { MdAccessTimeFilled } from "react-icons/md";


export default function Card({ heading, about, timeStamp, price, text, bgImg, pathway }) {
    return (
        <article className="card-container">
            <header className="card-header">
                <h2 className={price ? 'card-heading' : ""}>{heading}</h2>
                <p className="card-subheading">{about}</p>
                <div className="info">
                    <div>
                        <MdAccessTimeFilled
                            className='icon'
                            aria-hidden="true"
                            focusable="false" />
                        <p className='time'><span className="sr-only">Dĺžka vyšetrenia: </span>{timeStamp}</p>
                    </div>
                    {price && (
                        <p className="price">
                            <span className="highlight highlight-alt">Cena: {price}</span>
                        </p>
                    )}
                </div>
            </header>
            <div className="card-footer">
                <p className='text'>{text}</p>
                <Link
                    to="/rezervacia"
                    className='send-res'
                    state={{ about, price, bgImg, pathway }}
                    aria-label={`Objednať službu ${about}`}
                >
                    Objednať
                </Link>
            </div>
        </article>
    );
}

import React from 'react'
import { IoInformationCircleSharp } from "react-icons/io5";

export default function Recap({ about, price, formattedDate, appointmentTime }) {
    return (
        <>
            <aside className='recap' aria-labelledby="recap-heading">
                <h2 id="recap-heading">Rezervovaná služba</h2>
                <p className="recap-service">{about}</p>
                <dl className='recap-info'>
                    <div className='recap-row'>
                        <dt>Cena:</dt>
                        <dd>{price ? price : "Zdarma"}</dd>
                    </div>
                    <div className="recap-row">
                        <dt>Dĺžka trvania:</dt>
                        <dd>max. 30 minút</dd>
                    </div>
                    {formattedDate && (
                        <div className="recap-row">
                            <dt>Dátum vyšetrenia:</dt>
                            <dd>{formattedDate}</dd>
                        </div>
                    )}

                    {appointmentTime && (
                        <div className="recap-row">
                            <dt>Čas vyšetrenia:</dt>
                            <dd>{appointmentTime}</dd>
                        </div>
                    )}
                </dl>

                {price && (
                    <p className="recap-msg">
                        <IoInformationCircleSharp aria-hidden="true" focusable="false" />
                        <span className="message">Za vyšetrenie zaplatíte v lekárni.</span>
                    </p>
                )}
            </aside >
        </>
    )
}

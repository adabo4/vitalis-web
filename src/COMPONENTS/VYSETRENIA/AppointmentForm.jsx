import React, { useState } from 'react';
import 'flatpickr/dist/themes/material_green.css';
import Flatpickr from 'react-flatpickr';
import { Slovak } from 'flatpickr/dist/l10n/sk';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import "./appointmentForm.css"
import Recap from './Recap';
import { IoInformationCircleSharp } from "react-icons/io5";
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

const AppointmentForm = () => {
    const [appointmentDate, setAppointmentDate] = useState(null);
    const [appointmentTime, setAppointmentTime] = useState('');
    const [reserveDate, setReserveDate] = useState(false);

    const [step, setStep] = useState(1);
    const navigate = useNavigate();
    const routerLocation = useLocation();
    const { appointmentTime: oldTime, about, price, bgImg, pathway: reservationPathway, resFormPathway } = routerLocation.state || {};
    const appointmentPathway = routerLocation.pathname
    const [bookedTimes, setBookedTimes] = useState([]);

    useEffect(() => {
        if (resFormPathway === "/rezervacny-formular") {
            return;
        }
        if (reservationPathway !== "/vysetrenie") {
            navigate("/vysetrenie");
        }
    }, [navigate, reservationPathway, resFormPathway]);




    const setDate = function (date) {
        setAppointmentDate(date[0])
        setReserveDate(true);
    }

    const timeOptions = ["9:30", "10:30", "11:00", "13:30"];

    const date = new Date();
    const currentHour = date.getHours();
    const currentMinute = date.getMinutes();
    const currentDate = `${date.getDate()}. ${(date.getMonth() + 1).toString().padStart(2, "0")}. ${date.getFullYear()}`



    const formattedDate = appointmentDate
        ? new Intl.DateTimeFormat('sk-SK', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        }).format(appointmentDate)
        : 'No date selected';




    const isToday = currentDate === formattedDate

    useEffect(() => {
        if (formattedDate !== 'No date selected') {
            fetchBookedTimes(formattedDate);
        }
    }, [formattedDate]);

    const fetchBookedTimes = async (selectedDate) => {
        try {
            const q = query(
                collection(db, 'reservations'),
                where('date2', '==', selectedDate) // Ensure this matches Firestore date format
            );
            const querySnapshot = await getDocs(q);
            const bookedTimes = querySnapshot.docs.map((doc) => doc.data().appointmentTime);
            setBookedTimes(bookedTimes);

        } catch (error) {
            console.error('Error fetching booked times:', error);
            setBookedTimes([]);
        }
    };

    useEffect(() => {
        if (routerLocation.state) {
            const { appointmentDate: passedDate, appointmentTime: passedTime } = routerLocation.state;
            if (passedDate) {
                setAppointmentDate(new Date(passedDate));
            }
            setAppointmentTime(passedTime || '');
        }
    }, [routerLocation.state]);



    const handleNextStep = () => {

        if (appointmentDate && appointmentTime) {
            setStep(2);
            navigate('/rezervacny-formular', {
                state: {
                    appointmentTime,
                    appointmentDate,
                    formattedDate,
                    about,
                    price,
                    bgImg,
                    appointmentPathway
                }
            });

        }

    };

    const handlePrevStep = () => {
        navigate('/vysetrenie')

    };

    const availableTimeOptions = timeOptions.filter(
        (option) => !bookedTimes.includes(option)
    );


    return (
        <>
            <main className="appointment-container">
                {step === 1 && (
                    <section className='appointment-section' aria-labelledby="appointment-heading">
                        <div className="reserv-container">
                            <section className='reserve-date' aria-labelledby="date-heading">
                                <h1 id="appointment-heading" className="sr-only">
                                    Výber termínu vyšetrenia
                                </h1>

                                <h2 id="date-heading" className="sr-only">
                                    Výber dátumu
                                </h2>

                                <label htmlFor="appointment-date" className="sr-only">
                                    Zvoľte deň vyšetrenia
                                </label>
                                <Flatpickr
                                    className='calendar'
                                    value={appointmentDate}
                                    placeholder='Zvoľte deň vyšetrenia'
                                    onChange={(date) => setDate(date)}
                                    options={{
                                        disable: [function (date) {

                                            return (date.getDay() === 0 || date.getDay() === 6);

                                        }, "2026-12-24", "2026-12-25", "2026-12-26", "2026-05-01", "2026-07-05"], locale: Slovak, altInput: true, altFormat: "j. F Y", dateFormat: 'd.m.Y', minDate: 'today', maxDate: new Date().fp_incr(30)
                                    }}
                                    aria-describedby="appointment-date-help"
                                />
                                <p id="appointment-date-help" className="sr-only">
                                    Vyberte dostupný pracovný deň pre rezerváciu vyšetrenia.
                                </p>
                            </section>


                            {(reserveDate || oldTime) && <section className='reserve-time' aria-labelledby="time-heading">
                                <h2 id="time-heading" className="sr-only">
                                    Výber času
                                </h2>

                                <div className="box">
                                    <select className='btn-time'
                                        value={appointmentTime}
                                        onChange={(e) => setAppointmentTime(e.target.value)}
                                        required
                                        aria-describedby="appointment-time-help"
                                    >
                                        <option value="">Zvoľte čas vyšetrenia</option>

                                        {availableTimeOptions.map((option, i) => {
                                            const [optionHour, optionMinute] = option.split(":").map(Number)

                                            const disableOption = isToday && (
                                                optionHour < (currentHour + 1) ||
                                                (optionHour === currentHour && optionMinute <= currentMinute)
                                            )

                                            return (

                                                <option
                                                    className={disableOption ? "disabled" : ""}
                                                    key={i}
                                                    disabled={disableOption}
                                                    value={option}>{disableOption ? " -- " : option}</option>
                                            )

                                        })}
                                    </select>
                                    <p id="appointment-time-help" className="sr-only">
                                        Vyberte si z dostupných časov pre zvolený deň.
                                    </p>
                                </div>
                            </section>}
                        </div>


                        <aside className="recap-cont" aria-label="Súhrn vybranej služby">
                            <Recap price={price} about={about} />
                        </aside>
                    </section>
                )}
            </main>

            <nav className='buttons' aria-label="Navigácia formulára">
                <div>
                    <button type='button' className='btn-prev' onClick={handlePrevStep}>
                        Späť
                    </button>

                    <button
                        type='button'
                        className='btn-next tooltip-container'
                        onClick={handleNextStep}
                        disabled={!appointmentDate || !appointmentTime || !about}
                        aria-describedby={
                            !appointmentDate || !appointmentTime || !about
                                ? 'appointment-tooltip'
                                : undefined
                        }
                    >
                        Ďalej

                        {(!appointmentDate || !appointmentTime || !about) &&
                            <div
                                id="appointment-tooltip"
                                role='status'
                                aria-live="polite"
                                className="tooltip">
                                {!appointmentDate && <p><IoInformationCircleSharp aria-hidden="true" focusable="false" />Vyberte dátum</p>}
                                {!appointmentTime && <p><IoInformationCircleSharp aria-hidden="true" focusable="false" />Vyberte čas</p>}
                                {!about && <p><IoInformationCircleSharp aria-hidden="true" focusable="false" />Zvoľte krok Spät a vyberte druh vyšetrenia.</p>}
                            </div>
                        }
                    </button>


                </div>
            </nav>

            <div
                className='bgImg'
                aria-hidden="true"
                style={{
                    backgroundImage: `url(${bgImg})`
                }}>
            </div>
        </>
    );
};

export default AppointmentForm;

import React, { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import { useLocation, useNavigate } from 'react-router-dom';
import Recap from './Recap';
import Modal from './Modal';
import "./reservationForm.css"
import { HashLink } from 'react-router-hash-link';
import { modalData } from "./modalData"
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ReservationForm() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        appointmentDate,
        appointmentTime,
        formattedDate,
        about,
        price,
        bgImg,
        appointmentPathway
    } = location.state || {};

    const [submitted, setSubmitted] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [send, setSend] = useState("Odoslať");
    const [click, setClick] = useState(null)
    const errormsg = "Toto pole je povinné."

    const [closeModal, setCloseModal] = useState(false)

    const service_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const template_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID_RESERVATION_FORM;
    const public_ID = process.env.REACT_APP_EMAILJS_PUBLIC_ID

    const [modalContent, setModalContent] = useState({
        title: '',
        content: '',
        onConfirm: () => { }
    });

    const resFormPathway = location.pathname


    useEffect(() => {
        if (appointmentPathway !== "/rezervacia") {
            navigate("/vysetrenie")
        }
        return
    }, [navigate, appointmentPathway])


    const openModal = function ({ title, content, shouldNavigate = false }) {
        setModalContent({
            title,
            content,
            onConfirm: () => {
                setCloseModal(false);
                if (shouldNavigate) {

                    navigate("/vytvorenie-rezervacie", {
                        state: {
                            appointmentDate,
                            appointmentTime,
                            about,
                            price,
                            bgImg,
                            resFormPathway,
                        },
                    });
                }
            }
        });
        setCloseModal(true);
    };


    const openErrorModal = () => {
        openModal(modalData.error, { shouldNavigate: false })
    };

    const openSuccessModal = () => {
        openModal({ ...modalData.success, shouldNavigate: true });
    };

    const openCheckboxModal = () => {
        openModal(modalData.checkbox, { shouldNavigate: false })
    }


    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: ''
    });

    const [errors, setErrors] = useState({
        first_name: "",
        last_name: "",
        email: ""
    })


    const handleCheckboxChange = () => {
        setIsChecked((prevChecked) => !prevChecked);
    };

    const handleFocus = (inputName) => {
        setClick(inputName);
    };

    const handleBlur = (field, value) => {
        let error =
            value === ""
                ? errormsg
                : (field === "email" && !isValidEmail(value))
                    ? "Prosím, zadajte platnú emailovú adresu."
                    : "";

        setErrors({ ...errors, [field]: error })
        setClick(null)

    }

    function isValidEmail(email) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(email);
    }

    const handlePrevStep = () => {
        navigate('/rezervacia', {
            state: {
                appointmentDate, appointmentTime, about, price, bgImg, resFormPathway

            }
        });
        console.log(appointmentDate, appointmentTime, about, price)
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });


        if (submitted) {
            if (name === "email" && !isValidEmail(value)) {
                setErrors((prevErrors) => ({ ...prevErrors, [name]: "Prosím, zadajte platnú emailovú adresu." }));
            } else if (value === "") {
                setErrors((prevErrors) => ({ ...prevErrors, [name]: errormsg }));
            } else {
                setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
            }
        }
    };

    const validateForm = () => {
        const newErrors = {};


        if (formData.first_name === "") {
            newErrors.first_name = errormsg;
        }


        if (formData.last_name === "") {
            newErrors.last_name = errormsg;
        }

        if (formData.email === "") {
            newErrors.email = errormsg;
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Prosím, zadajte platnú emailovú adresu.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitted(true);
        setSend("Odosiela sa...")


        const templateParams = {
            date: formattedDate,
            about: about,
            price: price ? price : "Zdarma",
            time: appointmentTime,
            first_name: formData.first_name,
            last_name: formData.last_name,
            email: formData.email
        };

        const isFormValid = validateForm();

        const resetFormState = function () {
            setFormData({
                first_name: '',
                last_name: '',
                email: ''
            });
            setSubmitted(false);
            setSend("Odoslať")
            setIsChecked(false)

        }

        const handleFormErrors = function (callback) {

            if (callback) callback();
            resetFormState()
        }

        if (!about) {
            handleFormErrors();
            return;
        }

        if (!isChecked) {
            openCheckboxModal()
            setSend("Odoslať")
            return;
        }

        if (!isFormValid) {
            setSubmitted(false)
            setSend("Odoslať")
            return
        }

        // emailjs.send(
        //     process.env.REACT_APP_EMAILJS_SERVICE_ID,     // EmailJS service ID
        //     process.env.REACT_APP_EMAILJS_TEMPLATE_ID,    // EmailJS template ID
        //     templateParams,
        //     process.env.REACT_APP_EMAILJS_PUBLIC_ID      // Your public EmailJS user ID
        // )




        emailjs.send(service_ID, template_ID, templateParams, public_ID)

            .then(async (res) => {
                const appointmentRef = collection(db, 'reservations');
                await addDoc(appointmentRef, {
                    first_name: formData.first_name,
                    last_name: formData.last_name,
                    email: formData.email,
                    appointmentTime,
                    date2: formattedDate,
                    about,
                    price: price ? price : "Zdarma",
                    createdAt: new Date()
                });
                openSuccessModal();
                resetFormState();
            })
            .catch((err) => {
                console.error("Nastala chyba v odoslaní mailu.", err);
                openErrorModal();
                resetFormState();
            });

    }

    return (
        <main className='reservation-form'>
            {closeModal &&
                <Modal
                    setCloseModal={setCloseModal}
                    title={modalContent.title}
                    content={modalContent.content}
                    onConfirm={modalContent.onConfirm}></Modal>}

            <section className='recap-cont' aria-label="Súhrn rezervácie">
                <Recap
                    price={price}
                    about={about}
                    formattedDate={formattedDate}
                    appointmentTime={appointmentTime}></Recap>
            </section>


            <section className='res-form-container' aria-labelledby="reservation-form-heading">
                <form className='res-form' onSubmit={handleSubmit} noValidate>
                    <h1 id="reservation-form-heading" className='res-form-heading'>Rezervačný formulár</h1>
                    <div className={click === 'first_name' || formData.first_name ? "form-change-group anim-effect filled focus" : "form-change-group anim-effect"}>
                        <label className='form-change-label' htmlFor='first_name'>Meno:<span aria-hidden="true">*</span></label>
                        <input
                            className='form-change'
                            type="text"
                            name="first_name"
                            id='first_name'
                            value={formData.first_name}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur("first_name", formData.first_name)}
                            onFocus={() => handleFocus("first_name")}
                            aria-required="true"
                            aria-invalid={Boolean(errors.first_name)}
                            aria-describedby={errors.first_name ? 'first_name-error' : undefined}

                        />
                        {errors.first_name && (
                            <p id="first_name-error" className="error-msg" role="alert">
                                {errors.first_name}
                            </p>
                        )}
                    </div>

                    <div className={click === 'last_name' || formData.last_name ? "form-change-group anim-effect filled focus" : "form-change-group anim-effect"}>
                        <label className='form-change-label' htmlFor='last_name'>Priezvisko:<span aria-hidden="true">*</span></label>
                        <input
                            className='form-change'
                            type="text"
                            name="last_name"
                            id='last_name'
                            value={formData.last_name}
                            onChange={handleInputChange}
                            onBlur={() => handleBlur("last_name", formData.last_name)}
                            onFocus={() => handleFocus("last_name")}
                            aria-required="true"
                            aria-invalid={Boolean(errors.last_name)}
                            aria-describedby={errors.last_name ? 'last_name-error' : undefined}

                        />
                        {errors.last_name && (
                            <p id="last_name-error" className="error-msg" role="alert">
                                {errors.last_name}
                            </p>
                        )}
                    </div>
                    <div className={click === 'email' || formData.email ? "form-change-group anim-effect filled focus" : "form-change-group anim-effect"}>
                        <label className='form-change-label' htmlFor='email'>Váš email:<span aria-hidden="true">*</span></label>
                        <input
                            className='form-change'
                            type="email"
                            name="email"
                            id='email'
                            value={formData.email}
                            onChange={handleInputChange}
                            maxLength={255}
                            onBlur={() => handleBlur("email", formData.email)}
                            onInput={(e) => e.target.setCustomValidity("")}
                            onInvalid={(e) => e.target.setCustomValidity("Prosím, zadajte platnú emailovú adresu.")}
                            onFocus={() => handleFocus("email")}
                            autoComplete="email"
                            inputMode="email"
                            aria-required="true"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                        />
                        {errors.email && (
                            <p id="email-error" className="error-msg" role="alert">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <fieldset className='res-form-checkbox'>
                        <legend className="sr-only">Súhlas so spracovaním osobných údajov</legend>
                        <input type="checkbox" id='res-form-check-gdpr' checked={isChecked} onChange={handleCheckboxChange} />
                        <label htmlFor="res-form-check-gdpr">Súhlasím s <HashLink to="/gdpr#gdpr" spy={true} smooth={true} offset={50} duration={500} scroll={(el) => el.scrollIntoView({ behavior: 'smooth', block: 'start' })}> Podmienkami ochrany osobných údajov.</HashLink></label>
                    </fieldset>
                    <button type="submit" className='send-res'>{send}</button>
                </form>
            </section >

            <div className='buttons' aria-label="Navigácia formulára">
                <div>
                    <button type='button' className='btn-prev' onClick={handlePrevStep}>
                        Späť
                    </button>
                </div>
            </div>

            <div
                className='bgImg'
                aria-hidden="true"
                style={{
                    backgroundImage: `url(${bgImg})`
                }}>
            </div>
        </main>

    )
}

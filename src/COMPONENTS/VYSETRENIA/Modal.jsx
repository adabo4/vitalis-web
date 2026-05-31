import React from 'react'
import "./modal.css"

export default function Modal({ setCloseModal, title, content, onConfirm }) {
    const handleClose = () => {
        onConfirm();
        setCloseModal(false);
    };
    return (
        <>
            <div
                className="overlay"
                onClick={() => setCloseModal(false)}
                aria-hidden="true"
            />

            <div className="modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                aria-describedby="modal-description"
            >
                <button type='button'
                    onClick={handleClose}
                    class="close-modal"
                    aria-label="Zavrieť okno"
                >
                    &times;
                </button>
                <h2 id="modal-title">{title}</h2>
                <p id="modal-description">{content}</p>
            </div>


        </>
    )
}

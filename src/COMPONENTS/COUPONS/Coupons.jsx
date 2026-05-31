import "./coupons.css";

export default function Coupons() {
    const coupons = [
        {
            src: "../coupons/fpoho.webp",
            alt: "Logo poukážok Fokus Pohoda",
        },
        {
            src: "../coupons/edenred_darceky.webp",
            alt: "Logo Edenred Darčeky",
        },
        {
            src: "../coupons/edenred_sluzby.webp",
            alt: "Logo Edenred Služby",
        },
        {
            src: "../coupons/eticket.webp",
            alt: "Logo eTicket poukážok",
        },
        {
            src: "../coupons/upcadhoc.webp",
            alt: "Logo UP Cadhoc",
        },
    ];

    const giftCoupons = [
        {
            src: "./giftCoupons/coupon_20e.png",
            name: "poukazka20",
            alt: "Darčeková poukážka v hodnote 20 eur",
            label: "Otvoriť darčekovú poukážku v hodnote 20 eur v novom okne",
        },
        {
            src: "./giftCoupons/coupon_30e.png",
            name: "poukazka30",
            alt: "Darčeková poukážka v hodnote 30 eur",
            label: "Otvoriť darčekovú poukážku v hodnote 30 eur v novom okne",
        },
    ];

    return (
        <>
            <section
                id="coupons"
                className="coupons-section"
                aria-labelledby="coupons-heading"
            >
                <h2 id="coupons-heading" className="coupons-heading">
                    U nás akceptujeme nasledovné poukážky
                </h2>

                <ul className="coupons-list">
                    {coupons.map((coupon, index) => (
                        <li className="coupons-item" key={index}>
                            <img src={coupon.src} alt={coupon.alt} className="coupons-image" />
                        </li>
                    ))}
                </ul>
            </section>

            <section
                id="gift-coupons"
                className="gift-section"
                aria-labelledby="gift-coupons-heading"
            >
                <div className="gift-container">
                    <h2 id="gift-coupons-heading" className="gift-heading">
                        Ak chcete niekoho prekvapiť, máme pre Vás ideálny a praktický nápad
                        na darček
                    </h2>

                    <p className="gift-text">
                        Darčekové poukážky v hodnote 20 € alebo 30 € viete zakúpiť priamo v
                        lekárni alebo v dermocentre.
                    </p>

                    <ul className="gift-list" aria-label="Darčekové poukážky">
                        {giftCoupons.map((coupon) => (
                            <li className="gift-item" key={coupon.name}>
                                <a
                                    href={coupon.src}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={coupon.label}
                                    className="gift-link"
                                >
                                    <img
                                        src={coupon.src}
                                        alt={coupon.alt}
                                        className="gift-image"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
}

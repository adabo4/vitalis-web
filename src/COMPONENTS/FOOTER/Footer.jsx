import "./footer.css";
import { AiOutlineHome } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import { useState, useId, useRef } from "react";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  const year = new Date().getFullYear();
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const gdprId = useId();
  const statusId = useId();

  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const companyRef = useRef(null);

  const [values, setValues] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    user_name: "",
    user_email: "",
    message: "",
    gdpr: "",
  });

  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  function validateField(name, value) {
    switch (name) {
      case "user_name":
        return value.trim() ? "" : "Prosím zadajte meno.";
      case "user_email":
        if (!value.trim()) return "Prosím zadajte email.";
        return isValidEmail(value)
          ? ""
          : "Prosím zadajte email v správnom formáte.";
      case "message":
        return value.trim() ? "" : "Prosím zadajte text správy.";
      default:
        return "";
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));

    setSubmitMessage("");
  }

  function handleBlur(e) {
    const { name, value } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  }

  function handleCheckboxChange() {
    setIsChecked((prev) => !prev);

    setErrors((prev) => ({
      ...prev,
      gdpr: "",
    }));

    setSubmitMessage("");
  }

  async function sendEmail(e) {
    e.preventDefault();

    const newErrors = {
      user_name: validateField("user_name", values.user_name),
      user_email: validateField("user_email", values.user_email),
      message: validateField("message", values.message),
      gdpr: isChecked
        ? ""
        : "Na odoslanie formulára je potrebný súhlas so spracovaním osobných údajov.",
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) {
      setSubmitMessage(
        "Formulár obsahuje chyby. Skontrolujte prosím vyznačené polia.",
      );
      const firstErrorField = Object.keys(newErrors).find(
        (key) => newErrors[key],
      );

      const fieldMap = {
        user_name: nameId,
        user_email: emailId,
        message: messageId,
        gdpr: gdprId,
      };

      const el = document.getElementById(fieldMap[firstErrorField]);
      el?.focus();

      return;
    }

    try {
      setIsLoading(true);
      setSubmitMessage("");

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.user_name,
          email: values.user_email,
          message: values.message,
          company: companyRef.current?.value || "",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Email sa nepodarilo odoslať.");
      }

      setSubmitMessage("Správa bola úspešne odoslaná.");
      setValues({
        user_name: "",
        user_email: "",
        message: "",
      });
      setIsChecked(false);
      setErrors({
        user_name: "",
        user_email: "",
        message: "",
        gdpr: "",
      });
    } catch (error) {
      console.error(error);
      setSubmitMessage(
        error.message ||
          "Vyskytol sa problém s odoslaním správy. Skúste to prosím znova neskôr.",
      );
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <>
      <footer
        className="footer-container"
        id="kontakt"
        aria-labelledby="footer-heading"
      >
        <div className="footer-inner">
          <div className="footer-map-section" aria-labelledby="map-heading">
            <h2 id="map-heading" className="sr-only">
              Kde nás nájdete
            </h2>

            <section
              className="footer-contact"
              aria-labelledby="contact-info-heading"
            >
              <h2 id="footer-heading" className="footer-title">
                Kontakt a informácie
              </h2>

              <h3 id="contact-info-heading" className="sr-only">
                Kontakt
              </h3>

              <address className="footer-address-block">
                <p className="footer-address-line">
                  <AiOutlineHome aria-hidden="true" focusable="false" />
                  <span>Trhová 7435/4, 917 01 Trnava</span>
                </p>

                <p>
                  <strong>Otvorené:</strong>{" "}
                  <time dateTime="Mo-Fr 08:00-17:00">
                    Pondelok – Piatok: 8:00 – 17:00
                  </time>
                </p>

                <p>
                  <strong>Telefón:</strong>{" "}
                  <a href="tel:+421335936043">033/593 60 43</a>
                </p>

                <p>
                  <strong>Dermocentrum:</strong>{" "}
                  <a href="tel:+421335445546">033/544 55 46</a>
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:lekarenvitalis@gmail.com">
                    lekarenvitalis@gmail.com
                  </a>
                </p>
              </address>

              <p className="footer-social">
                <a
                  href="https://www.facebook.com/profile.php?id=100057504068840"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Otvoriť Facebook profil Lekárne Vitalis"
                >
                  <BsFacebook aria-hidden="true" focusable="false" />
                  <span className="sr-only">Facebook</span>
                </a>
              </p>
            </section>

            <iframe
              id="map"
              className="footer-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2650.1969577576647!2d17.584933215067394!3d48.37595264250809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476ca080f47889eb%3A0x79afb8eac30f9300!2sTrhov%C3%A1%207435%2F4%2C%20917%2001%20Trnava!5e0!3m2!1ssk!2ssk!4v1679416855562!5m2!1ssk!2ssk"
              width="450"
              height="400"
              style={{ border: "0" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa s polohou Lekárne Vitalis v Trnave"
            ></iframe>
          </div>
          <div className="footer-content">
            <section
              className="footer-form-section"
              aria-labelledby="contact-form-heading"
            >
              <h2 id="contact-form-heading" className="footer-title">
                Kontaktujte nás
              </h2>

              <form className="footer-form" onSubmit={sendEmail} noValidate>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor={nameId}>Meno</label>
                    <input
                      id={nameId}
                      type="text"
                      name="user_name"
                      value={values.user_name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="name"
                      className={
                        errors.user_name ? "input error-border" : "input"
                      }
                      aria-invalid={Boolean(errors.user_name)}
                      aria-describedby={
                        errors.user_name ? `${nameId}-error` : undefined
                      }
                    />
                    {errors.user_name && (
                      <p
                        id={`${nameId}-error`}
                        className="error-text"
                        role="alert"
                      >
                        {errors.user_name}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label htmlFor={emailId}>Email</label>
                    <input
                      id={emailId}
                      type="email"
                      name="user_email"
                      value={values.user_email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      autoComplete="email"
                      inputMode="email"
                      className={
                        errors.user_email ? "input error-border" : "input"
                      }
                      aria-invalid={Boolean(errors.user_email)}
                      aria-describedby={
                        errors.user_email ? `${emailId}-error` : undefined
                      }
                    />
                    {errors.user_email && (
                      <p
                        id={`${emailId}-error`}
                        className="error-text"
                        role="alert"
                      >
                        {errors.user_email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor={messageId}>Správa</label>
                  <textarea
                    id={messageId}
                    name="message"
                    rows="8"
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={
                      errors.message ? "textarea error-border" : "textarea"
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? `${messageId}-error` : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id={`${messageId}-error`}
                      className="error-text"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="checkbox-row">
                  <input
                    type="checkbox"
                    id={gdprId}
                    checked={isChecked}
                    onChange={handleCheckboxChange}
                    aria-describedby={
                      errors.gdpr ? `${gdprId}-error` : undefined
                    }
                  />
                  <label htmlFor={gdprId}>
                    Oboznámil/a som sa s{" "}
                    <HashLink
                      to="/gdpr#gdpr"
                      smooth
                      scroll={(el) =>
                        el.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        })
                      }
                    >
                      informáciami o spracúvaní osobných údajov
                    </HashLink>
                    .
                  </label>
                </div>

                {errors.gdpr && (
                  <p
                    id={`${gdprId}-error`}
                    className="error-text"
                    aria-live="polite"
                  >
                    {errors.gdpr}
                  </p>
                )}

                <div
                  style={{
                    position: "absolute",
                    left: "-9999px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                  }}
                  aria-hidden="true"
                >
                  <label htmlFor="company">Company</label>
                  <input
                    ref={companyRef}
                    id="company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    disabled={isLoading}
                    aria-busy={isLoading}
                  >
                    {isLoading ? "Odosiela sa..." : "Odoslať"}
                  </button>
                </div>

                <p
                  id={statusId}
                  className="form-status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {submitMessage}
                </p>
              </form>
            </section>
          </div>
        </div>
      </footer>

      <div className="subfooter">
        <nav aria-label="Právne odkazy">
          <ul className="subfooter-list">
            <li>
              <HashLink
                to="/gdpr#gdpr"
                smooth
                scroll={(el) =>
                  el.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                Ochrana súkromia
              </HashLink>
            </li>
            <li>
              <HashLink
                to="/cookies#cookies"
                smooth
                scroll={(el) =>
                  el.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                Cookies
              </HashLink>
            </li>
            <li className="subfooter-copy">
              <small>© Lekáreň Vitalis {year}</small>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}

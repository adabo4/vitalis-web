import { useState } from "react";
import "./chatbot.css";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

const MAX_MESSAGE_LENGTH = 500;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Dobrý deň 👋 Som virtuálny asistent Lekárne Vitalis. Ako vám môžem pomôcť?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // const [handoffRequest, setHandoffRequest] = useState(null);
  // const [showHandoffForm, setShowHandoffForm] = useState(false);
  // const [handoffEmail, setHandoffEmail] = useState("");
  // const [handoffLoading, setHandoffLoading] = useState(false);
  // const [handoffError, setHandoffError] = useState("");

  const quickQuestions = [
    "Aké máte otváracie hodiny?",
    "Kde vás nájdem?",
    "Aké vyšetrenia robíte?",
    "Aké sú pohotovostné lekárne dnes otvorené?",
  ];

  // const handleHandoffSubmit = async (event) => {
  //   event.preventDefault();

  //   if (!handoffRequest || !handoffEmail.trim()) return;

  //   setHandoffLoading(true);
  //   setHandoffError("");

  //   try {
  //     const response = await fetch("/api/handoff", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         email: handoffEmail.trim(),
  //         message: handoffRequest.message,
  //       }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || "Otázku sa nepodarilo odoslať.");
  //     }

  //     setMessages((prev) => [
  //       ...prev,
  //       {
  //         role: "assistant",
  //         content:
  //           "Ďakujem. **Vašu otázku som odovzdal lekárnikovi Lekárne Vitalis.** Odpoveď dostanete na uvedenú e-mailovú adresu počas pracovných dní.",
  //       },
  //     ]);

  //     setHandoffRequest(null);
  //     setShowHandoffForm(false);
  //     setHandoffEmail("");
  //   } catch (error) {
  //     console.error(error);

  //     setHandoffError(
  //       "Otázku sa momentálne nepodarilo odoslať. Skúste to, prosím, neskôr.",
  //     );
  //   } finally {
  //     setHandoffLoading(false);
  //   }
  // };

  const sendMessage = async (text = input) => {
    const trimmedInput = text.trim();

    if (!trimmedInput || loading) return;

    // Ak používateľ pokračuje v konverzácii,
    // zrušíme predchádzajúci rozpracovaný handoff.
    // if (showHandoffForm || handoffRequest) {
    //   setShowHandoffForm(false);
    //   setHandoffRequest(null);
    //   setHandoffEmail("");
    //   setHandoffError("");
    // }

    const userMessage = {
      role: "user",
      content: trimmedInput,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      console.time("CHAT_TOTAL_FRONTEND");
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      console.timeEnd("CHAT_TOTAL_FRONTEND");

      if (response.status === 429) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "**Momentálne ste vyčerpali dostupný počet otázok.** Skúste to, prosím, znova neskôr.",
          },
        ]);

        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Nepodarilo sa získať odpoveď.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);

      // if (data.handoff) {
      //   setHandoffRequest({
      //     message: trimmedInput,
      //   });
      // }
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Ospravedlňujem sa, momentálne sa mi nepodarilo odpovedať.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className="chatbot-wrapper">
      {isOpen && (
        <div className="chatbot">
          <div className="chatbot-header">
            <div>
              <h3>Vitalis asistent</h3>
              <span>Online</span>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Zavrieť chat"
            >
              ×
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message ${
                  message.role === "user"
                    ? "chatbot-message-user"
                    : "chatbot-message-assistant"
                }`}
              >
                {message.role === "assistant" ? (
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
            ))}

            {loading && (
              <div className="chatbot-message chatbot-message-assistant">
                Premýšľam...
              </div>
            )}

            {/* {handoffRequest && !showHandoffForm && (
              <div className="chatbot-handoff-actions">
                <button type="button" onClick={() => setShowHandoffForm(true)}>
                  Áno, chcem sa poradiť
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setHandoffRequest(null);
                    setShowHandoffForm(false);
                  }}
                >
                  Nie, ďakujem
                </button>
              </div>
            )} */}

            {/* {handoffRequest && showHandoffForm && (
              <form
                className="chatbot-handoff-form"
                onSubmit={handleHandoffSubmit}
              >
                <p>
                  Zadajte, prosím, e-mailovú adresu, na ktorú vám môže lekárnik
                  odpovedať.
                </p>

                <p className="chatbot-handoff-privacy">
                  Odoslaním otázky budú váš e-mail a obsah správy použité na
                  vybavenie vašej požiadavky.{" "}
                  <Link to="/gdpr">Viac o ochrane osobných údajov</Link>
                </p>

                <label
                  htmlFor="handoff-email"
                  className="chatbot-handoff-label"
                >
                  E-mailová adresa
                </label>

                <input
                  id="handoff-email"
                  type="email"
                  value={handoffEmail}
                  onChange={(event) => setHandoffEmail(event.target.value)}
                  placeholder="vas@email.sk"
                  required
                  disabled={handoffLoading}
                />

                {handoffError && (
                  <p className="chatbot-handoff-error">{handoffError}</p>
                )}

                <button
                  type="submit"
                  disabled={handoffLoading || !handoffEmail.trim()}
                >
                  {handoffLoading
                    ? "Odosielam..."
                    : "Odoslať otázku lekárnikovi"}
                </button>

                <button
                  type="button"
                  className="chatbot-handoff-cancel"
                  onClick={() => {
                    setHandoffRequest(null);
                    setShowHandoffForm(false);
                    setHandoffEmail("");
                    setHandoffError("");
                  }}
                >
                  Zrušiť
                </button>
              </form>
            )} */}
          </div>

          <div className="chatbot-quick-questions">
            {quickQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => sendMessage(question)}
                disabled={loading}
              >
                {question}
              </button>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Napíšte otázku..."
              disabled={loading}
            />

            <span className="chatbot-character-count">
              {input.length}/{MAX_MESSAGE_LENGTH}
            </span>

            <button type="submit" disabled={loading || !input.trim()}>
              ➤
            </button>
          </form>

          <p className="chatbot-privacy">
            🔒 Do chatu nevkladajte osobné údaje ani informácie o zdravotnom
            stave. <Link to="/gdpr">Viac o ochrane osobných údajov</Link>
          </p>
        </div>
      )}

      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Otvoriť chat"
        >
          💬
        </button>
      )}
    </div>
  );
}

import OpenAI from "openai";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { systemPrompt } from "./systemPrompt";
import { getPharmacyDuty } from "./getPharmacyDuty";

console.log("CHAT MODULE LOADED:", new Date().toISOString());

const redis = Redis.fromEnv();

const ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(20, "1 h"),
    analytics: false,
});

const MAX_MESSAGE_LENGTH = 500;
const MAX_MESSAGES = 10;

const tools = [
    {
        type: "function",
        name: "get_pharmacy_duty",
        description:
            "Získa oficiálny rozpis lekárenskej pohotovostnej služby pre okres Trnava pre konkrétny dátum.",
        parameters: {
            type: "object",
            properties: {
                day: {
                    type: "integer",
                    description: "Deň v mesiaci.",
                },
                month: {
                    type: "integer",
                    description: "Číslo mesiaca od 1 do 12.",
                },
                year: {
                    type: "integer",
                    description: "Rok, napríklad 2026.",
                },
            },
            required: ["day", "month", "year"],
            additionalProperties: false,
        },
    },
];

const responseFormat = {
    type: "json_schema",
    name: "vitalis_response",
    strict: true,

    schema: {
        type: "object",

        properties: {
            answer: {
                type: "string",
                description:
                    "Krátka odpoveď určená používateľovi v prirodzenej slovenčine.",
            },

            handoff: {
                type: "boolean",
                description:
                    "True iba ak používateľ potrebuje individuálnu konzultáciu s lekárnikom.",
            },
        },

        required: ["answer", "handoff"],

        additionalProperties: false,
    },
};

function getBratislavaDateString() {
    return new Intl.DateTimeFormat("sk-SK", {
        timeZone: "Europe/Bratislava",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        weekday: "long",
    }).format(new Date());
}

export default {
    async fetch(request) {
        console.log("CHAT REQUEST START:", new Date().toISOString());
        console.time("TOTAL");



        if (request.method !== "POST") {
            return Response.json(
                { error: "Method not allowed" },
                { status: 405 }
            );
        }


        try {

            console.log(
                "OPENAI KEY EXISTS:",
                !!process.env.OPENAI_API_KEY
            );

            const openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
            });
            // --------------------------------
            // 1. BODY
            // --------------------------------

            const { messages } = await request.json();



            if (!Array.isArray(messages) || messages.length === 0) {
                return Response.json(
                    { error: "Messages are required" },
                    { status: 400 }
                );
            }

            // --------------------------------
            // 2. VALIDÁCIA POSLEDNEJ SPRÁVY
            // --------------------------------

            const lastMessage = messages[messages.length - 1];

            if (
                !lastMessage ||
                typeof lastMessage.content !== "string"
            ) {
                return Response.json(
                    { error: "Neplatná správa." },
                    { status: 400 }
                );
            }

            if (!lastMessage.content.trim()) {
                return Response.json(
                    { error: "Správa nemôže byť prázdna." },
                    { status: 400 }
                );
            }

            if (lastMessage.content.length > MAX_MESSAGE_LENGTH) {
                return Response.json(
                    { error: "Správa je príliš dlhá." },
                    { status: 400 }
                );
            }

            // --------------------------------
            // 3. POSLEDNÝCH 10 SPRÁV
            // --------------------------------

            const recentMessages = messages.slice(-MAX_MESSAGES);

            const safeMessages = recentMessages
                .filter(
                    (message) =>
                        (message.role === "user" ||
                            message.role === "assistant") &&
                        typeof message.content === "string"
                )
                .map((message) => ({
                    role: message.role,
                    content: message.content,
                }));

            // --------------------------------
            // 4. RATE LIMIT
            // --------------------------------

            const forwardedFor =
                request.headers.get("x-forwarded-for");

            const ip = forwardedFor
                ? forwardedFor.split(",")[0].trim()
                : "unknown";

            const rateLimitResult =
                await ratelimit.limit(`chat:${ip}`);

            if (!rateLimitResult.success) {
                return Response.json(
                    {
                        error:
                            "Dosiahli ste limit otázok. Skúste to, prosím, neskôr.",
                    },
                    { status: 429 }
                );
            }

            // --------------------------------
            // 5. INSTRUCTIONS
            // --------------------------------

            const currentDate = getBratislavaDateString();

            const instructions = `
${systemPrompt}

AKTUÁLNY DÁTUM:
Dnes je ${currentDate}.
Časové pásmo: Europe/Bratislava.

DYNAMICKÉ INFORMÁCIE:

Pri otázkach o lekárenskej pohotovostnej službe,
otvorených lekárňach mimo Lekárne Vitalis alebo o tom,
kde je možné v Trnave nájsť otvorenú lekáreň,
použi nástroj get_pharmacy_duty.

Ak sa používateľ pýta na dnešok, použi dnešný dátum uvedený vyššie.

Pri odpovedi o pohotovostnej službe používaj iba údaje
vrátené nástrojom get_pharmacy_duty.

Nevymýšľaj názvy lekární, adresy ani otváracie hodiny.
`;

            // --------------------------------
            // 6. PRVÝ OPENAI REQUEST
            // --------------------------------


            console.time("OPENAI_1");
            let response = await openai.responses.create({
                model: "gpt-5-mini",

                instructions,

                input: safeMessages,

                tools,

                reasoning: {
                    effort: "low",
                },

                text: {
                    verbosity: "low",
                    format: responseFormat,
                },

                store: false,
            });

            console.timeEnd("OPENAI_1");

            // --------------------------------
            // 7. FUNCTION CALLING
            // --------------------------------

            const toolCalls = response.output.filter(
                (item) => item.type === "function_call"
            );

            if (toolCalls.length > 0) {
                const toolOutputs = [];

                for (const toolCall of toolCalls) {
                    if (toolCall.name === "get_pharmacy_duty") {
                        try {
                            const args = JSON.parse(toolCall.arguments);

                            const duty = await getPharmacyDuty({
                                day: args.day,
                                month: args.month,
                                year: args.year,
                            });

                            toolOutputs.push({
                                type: "function_call_output",
                                call_id: toolCall.call_id,
                                output: JSON.stringify(duty),
                            });
                        } catch (error) {
                            console.error(
                                "get_pharmacy_duty error:",
                                error
                            );

                            toolOutputs.push({
                                type: "function_call_output",
                                call_id: toolCall.call_id,
                                output: JSON.stringify({
                                    error:
                                        "Aktuálny rozpis lekárenskej pohotovostnej služby sa nepodarilo načítať.",
                                }),
                            });
                        }
                    }
                }

                // --------------------------------
                // 8. GPT DOSTANE VÝSLEDOK TOOLU
                // --------------------------------

                console.time("OPENAI_2");

                response = await openai.responses.create({
                    model: "gpt-5-mini",

                    instructions,

                    input: [
                        ...safeMessages,
                        ...response.output,
                        ...toolOutputs,
                    ],

                    tools,

                    reasoning: {
                        effort: "low",
                    },

                    text: {
                        verbosity: "low",
                        format: responseFormat,
                    },

                    store: false,
                });

                console.timeEnd("OPENAI_2");
            }

            // --------------------------------
            // 9. STRUCTURED OUTPUT
            // --------------------------------

            if (!response.output_text) {
                throw new Error(
                    "OpenAI returned empty response"
                );
            }

            const result = JSON.parse(response.output_text);

            // --------------------------------
            // 10. FRONTEND RESPONSE
            // --------------------------------
            console.timeEnd("TOTAL");
            return Response.json({
                answer: result.answer,
                handoff: result.handoff,
            });
        } catch (error) {
            console.error("OpenAI chat error:", error);

            return Response.json(
                {
                    error:
                        "Momentálne sa mi nepodarilo odpovedať.",
                },
                {
                    status: 500,
                }
            );
        }
    },
};
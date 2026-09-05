import { OpenRouter } from "@openrouter/sdk";
import { systemPrompt } from "./systemPrompt";

const openrouter = new OpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
});

const MAX_MESSAGE_LENGTH = 500;

export default {
    async fetch(request) {
        if (request.method !== "POST") {
            return Response.json(
                { error: "Method not allowed" },
                { status: 405 }
            );
        }

        try {
            const { messages } = await request.json();

            if (!Array.isArray(messages) || messages.length === 0) {
                return Response.json(
                    { error: "Messages are required" },
                    { status: 400 }
                );
            }

            const lastMessage = messages[messages.length - 1];

            if (
                !lastMessage ||
                typeof lastMessage.content !== "string" ||
                lastMessage.content.length > MAX_MESSAGE_LENGTH
            ) {
                return Response.json(
                    { error: "Správa je príliš dlhá." },
                    { status: 400 }
                );
            }

            const completion = await openrouter.chat.send({
                chatRequest: {
                    model: "qwen/qwen3-next-80b-a3b-instruct",
                    messages: [
                        {
                            role: "system",
                            content: systemPrompt,
                        },
                        ...messages,
                    ],
                },
            });

            const rawAnswer = completion.choices[0].message.content || "";

            const handoffMarker = "[[PHARMACIST_HANDOFF]]";
            const handoff = rawAnswer.includes(handoffMarker);

            const answer = rawAnswer
                .replaceAll(handoffMarker, "")
                .trim();

            return Response.json({
                answer,
                handoff,
            });
        } catch (error) {
            console.error("OpenRouter error:", error);

            return Response.json(
                { error: "Something went wrong" },
                { status: 500 }
            );
        }
    },
};
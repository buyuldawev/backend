import { broker } from "./client.js";

export const subscribe = async (subject: string) => {
    const sub = broker.subscribe(subject);

    for await (const message of sub) {
        const data = new TextDecoder().decode(message.data);

        console.log("Received message:", JSON.parse(data));
    }
};
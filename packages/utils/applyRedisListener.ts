import Redis from "ioredis";
import { serverEvents } from "./events";

export type Channel = "zakat-events" | "terminal-notification";

export const publisher = new Redis(
    process.env.REDIS_URL ?? "redis://localhost:6379"
);

const subscriber = new Redis(process.env.REDIS_URL ?? "redis://localhost:6379");

export const applyRedisListener = () => {
    subscriber.subscribe("zakat-events", (err, count) => {
        if (err) {
            console.error("Failed to subscribe: %s", err.message);
        } else {
            console.log(
                `Subscribed successfully! This client is currently subscribed to ${count} channels.`
            );
        }
    });

    subscriber.subscribe("terminal-notification", (err, count) => {
        if (err) {
            console.error("Failed to subscribe: %s", err.message);
        } else {
            console.log(
                `Subscribed successfully! This client is currently subscribed to ${count} channels.`
            );
        }
    });

    subscriber.on("message", (channel: Channel, message) => {
        console.log(`Received ${message} from ${channel}`);

        if (channel === "zakat-events") {
            serverEvents.emit(channel, JSON.parse(message));
        }

        if (channel === "terminal-notification") {
            serverEvents.emit(channel, JSON.parse(message));
        }
    });
};

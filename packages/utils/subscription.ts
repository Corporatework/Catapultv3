import { on } from "events";
import type { EventEmitter } from "stream";

import { publisher, type Channel } from "./applyRedisListener";
import { serverEvents } from "./events";

// import { z } from "zod";
// import { on } from "events";

// import { serverEvents } from "../../utils/events";
// import { publisher } from "../../utils/applyRedisListener";
// import { pushVoice } from "../../common/pushVoice";
// import { privateProcedure, publicProcedure, router } from "../../trpc";
// import { sendNotification } from "../../common/TPS-OBDX/sendNotification";

export const redisEmit = (eventName: Channel, data: any) => {
    publisher.publish(eventName, JSON.stringify(data));
};

export const createSubscriptionHandler = <T>(
    emitter: EventEmitter,
    eventName: Channel
) => {
    return async function* (opts: { signal?: AbortSignal }) {
        try {
            for await (const [data] of on(emitter, eventName, {
                signal: opts.signal,
            })) {
                yield data as T;
            }
        } catch (err) {
            if (opts.signal?.aborted) {
                console.log(`[${eventName}] Subscription aborted by client.`);
            } else {
                console.error(`[${eventName}] Unexpected error:`, err);
            }
        } finally {
            console.log(`[${eventName}] Cleaning up listener`);
        }
    };
};

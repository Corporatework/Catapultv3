import superjson from "superjson";
import * as trpcExpress from "@trpc/server/adapters/express";
import { z } from "zod";
import { initTRPC } from "@trpc/server";

export const createContext = ({
    req,
    res,
}: trpcExpress.CreateExpressContextOptions) => ({ req, res });

type Context = Awaited<ReturnType<typeof createContext>>;

export const t = initTRPC.context<Context>().create({
    transformer: superjson,
    errorFormatter: (opts) => {
        const { shape, error } = opts;

        return {
            ...shape,
            data: {
                ...shape.data,
                error: {
                    ...(error.code === "BAD_REQUEST"
                        ? error.cause instanceof z.ZodError
                            ? error.cause.issues.map((issue) => ({
                                  path: issue.path,
                                  message: issue.message,
                              }))
                            : error.cause
                        : error.cause),
                },
            },
        };
    },
});

export const router = t.router;
export const publicProcedure = t.procedure;

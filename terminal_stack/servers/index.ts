import express from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

import { createContext } from "@/trpc";

import { appRouter } from "./src/routers/_index";

const app = express();

app.use("/trpc", createExpressMiddleware({ createContext, router: appRouter }));

app.listen(3001, () => {
    console.log("App has started at 3001");
});

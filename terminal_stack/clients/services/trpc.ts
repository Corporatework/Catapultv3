import { createTRPCReact } from "@trpc/react-query";

import type { AppRouter } from "../../servers/src/routers/_index";

export const trpc = createTRPCReact<AppRouter>();

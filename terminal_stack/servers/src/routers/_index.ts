import { z } from "zod";
import { publicProcedure, router } from "../services/trpc";

import { apiGwApi } from "src/common/endpoints";
import { typedAxiosResponse } from "src/common/utils";
import { responseError } from "@/utils";

export const appRouter = router({
    v1: router({
        tarus: router({
            stp: router({
                generateQr: publicProcedure
                    .input(
                        z.object({
                            type: z.enum(["qrid", "uuid"]),
                            transaction: z.object({
                                currency: z
                                    .enum(["BND"])
                                    .optional()
                                    .default("BND"),
                                amount: z.coerce.number().optional(),
                            }),
                            merchant: z.object({
                                ROC: z.string().trim(),
                            }),
                            additionalData: z
                                .object({
                                    terminalId: z.string().optional(),
                                })
                                .optional(),
                        })
                    )
                    .output(
                        z.object({
                            refNumber: z.string().optional(),
                            id: z.string(),
                            emv: z.string(),
                        })
                    )
                    .query(async () => {
                        const axiosResponse = await typedAxiosResponse(
                            apiGwApi.post("/api/v1/customer/tarus/rtp/qr"),
                            z.object({
                                refNumber: z.string().optional(),
                                id: z.string(),
                                emv: z.string(),
                            })
                        );

                        if (axiosResponse.error)
                            throw responseError({
                                code: "TPS-ValidationError",
                            });

                        return { ...axiosResponse.data };
                    }),
            }),
        }),
    }),
});

export type AppRouter = typeof appRouter;

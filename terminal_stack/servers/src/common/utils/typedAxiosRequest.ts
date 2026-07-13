import { z } from "zod";
import { DateTime } from "luxon";
import { isAxiosError, type AxiosResponse } from "axios";

import { responseError } from "@/utils";

export const typedAxiosResponse = async <T extends z.ZodSchema>(
    axios: Promise<AxiosResponse>,
    schema: T
): Promise<z.SafeParseReturnType<z.ZodError, z.infer<T>>> => {
    try {
        const axiosCaller = await axios;

        console.log(
            `[${DateTime.now().toFormat(
                "dd/LL/yyyy hh:mm:ssa"
            )}][INFO] TPS API call - API call to ${axiosCaller.config.baseURL}${
                axiosCaller.config.url
            }${
                axiosCaller.config.params
                    ? `?${new URLSearchParams(
                          axiosCaller.config.params
                      ).toString()}`
                    : ``
            }.`
        );

        console.log(`${JSON.stringify(axiosCaller.data, null, 4)}`);

        return schema.safeParse(axiosCaller.data);
    } catch (error) {
        if (isAxiosError(error) && error.code === "ConnectionRefused") {
            console.log(
                `[${DateTime.now().toFormat(
                    "dd/LL/yyyy hh:mm:ssa"
                )}][ERROR] TPS API call - API call failed due to connection refused.`
            );

            console.log(
                `${JSON.stringify(
                    {
                        code: "TPS-Timeout",
                        internal: error.message,
                    },
                    null,
                    4
                )}`
            );

            return responseError({
                code: "TPS-Timeout",
                internal: error.message,
            });
        }

        if (isAxiosError(error) && error.code === "ECONNABORTED") {
            console.log(
                `[${DateTime.now().toFormat(
                    "dd/LL/yyyy hh:mm:ssa"
                )}][ERROR] TPS API call - API call failed due to connection aborted.`
            );

            console.log(
                `${JSON.stringify(
                    {
                        code: "TPS-Timeout",
                        internal: error.message,
                    },
                    null,
                    4
                )}`
            );

            return responseError({
                code: "TPS-Timeout",
                internal: error.message,
            });
        }

        if (isAxiosError(error)) {
            console.log(
                `[${DateTime.now().toFormat(
                    "dd/LL/yyyy hh:mm:ssa"
                )}][ERROR] TPS API call - API call failed due to internal server error.`
            );

            console.log(
                `${JSON.stringify(
                    {
                        code: "TPS-InternalServerError",
                        internal: `${error.message}${JSON.stringify(
                            error.response?.data
                        )}`,
                    },
                    null,
                    4
                )}`
            );

            return responseError({
                code: "TPS-InternalServerError",
                internal: `${error.message}${JSON.stringify(
                    error.response?.data
                )}`,
            });
        }

        console.log(
            `[${DateTime.now().toFormat(
                "dd/LL/yyyy hh:mm:ssa"
            )}][ERROR] TPS API call - API call failed due to internal server error.`
        );

        console.log(
            `${JSON.stringify(
                {
                    code: "TPS-InternalServerError",
                    internal: String(error),
                },
                null,
                4
            )}`
        );

        return responseError({
            code: "TPS-InternalServerError",
            internal: String(error),
        });
    }
};

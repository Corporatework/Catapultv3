import { TRPCClientError } from "@trpc/client";
import { responseError } from "./responseError";

export const resolveTrpcFn = async <T>(fn: () => Promise<T>): Promise<T> => {
    try {
        return await fn();
    } catch (error) {
        if (error instanceof TRPCClientError) {
            console.log(error);
            return responseError({
                code: error.data.error.error.code,
                message: error.data.error.error.message,
                errors: error.data.error.error.errors,
                internal: error.data.error.internal,
            });
        }

        return responseError({
            code: "TPS-InternalServerError",
        });
    }
};

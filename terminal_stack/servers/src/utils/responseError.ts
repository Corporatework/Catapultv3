import { TRPCError } from "@trpc/server";
import { DateTime } from "luxon";

export const serverResponse = {
    Unauthorised: {
        code: "UNAUTHORIZED",
        message:
            "The data that you requesting is not accessible because you do not have the necessary permissions.",
    },
    Timeout: {
        code: "TIMEOUT",
        message:
            "The server took too long to respond while retrieving the data that you requested.",
    },
    NotFound: {
        code: "NOT_FOUND",
        message:
            "We encountered an issue while retrieving the data that you requested.",
    },
    ValidationError: {
        code: "BAD_REQUEST",
        message:
            "We encountered an issue while processing the data that you requested.",
    },
    InternalServerError: {
        code: "INTERNAL_SERVER_ERROR",
        message:
            "The server encountered an unexpected condition that prevented it from fulfilling the request that you requested.",
    },
    "TPS-Timeout": {
        code: "TIMEOUT",
        message:
            "The server took too long to respond while retrieving the data from the third-party system.",
    },
    "TPS-Unreachable": {
        code: "TIMEOUT",
        message:
            "The server refused the connection while retrieving the data from the third-party system.",
    },
    "TPS-NotFound": {
        code: "NOT_FOUND",
        message:
            "We encountered an issue while retrieving the data from the third-party system.",
    },
    "TPS-ValidationError": {
        code: "BAD_REQUEST",
        message:
            "We encountered an issue while processing data from the third-party system.",
    },
    "TPS-UnprocessableContent": {
        code: "UNPROCESSABLE_CONTENT",
        message:
            "The request cannot be processed due to the condition that prevented it from fulfilling the request from the third-party system",
    },
    "TPS-InternalServerError": {
        code: "INTERNAL_SERVER_ERROR",
        message:
            "The server encountered an unexpected condition that prevented it from fulfilling the request from the third-party system.",
    },
} satisfies Record<string, { code: TRPCError["code"]; message: string }>;

type ServerResponseCode = keyof typeof serverResponse;

type Errors = {
    path?: (string | number)[];
    message: string;
}[];

export type ErrorResponse = {
    type: "error";
    error: {
        code: ServerResponseCode;
        message: string;
        errors?: Errors;
    };
    internal?: string;
};

export const responseError = ({
    code,
    message,
    errors = [],
    internal,
}: {
    code: ServerResponseCode;
    message?: string;
    errors?: Errors;
    internal?: string;
}) => {
    console.log(
        `[${DateTime.now().toFormat(
            "dd/LL/yyyy hh:mm:ssa"
        )}][ERROR] ${"APIGW internal call"} - ${serverResponse[code].code}: ${
            message ? message : serverResponse[code].message
        }.`
    );

    throw new TRPCError({
        code: serverResponse[code].code,
        message: message
            ? JSON.stringify(message)
            : serverResponse[code].message,
        cause: {
            type: "error" as const,
            error: {
                code,
                message: message ?? serverResponse[code].message,
                errors: errors.map((error) => ({
                    ...error,
                    path: error.path
                        ? error.path.map((path) => `${path}`).join("-")
                        : "",
                })),
            },
            internal: internal ?? "Something went wrong",
        },
    });
};

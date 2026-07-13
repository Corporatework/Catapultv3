import type { z } from "zod";

export const formatZodErrors = (error: z.ZodError) => {
    return error.issues.flatMap((issue) =>
        issue.code === "invalid_union" && "unionErrors" in issue
            ? issue.unionErrors.flatMap((e) => e.issues)
            : [issue]
    );
};

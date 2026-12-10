import { infer as inferation, stringFormat } from "zod/mini";

export const snowflake = stringFormat("snowflake", /^\d{17,20}$/, {
    error: "Invalid Snowflake ID",
});

export type snowflake = inferation<typeof snowflake>;

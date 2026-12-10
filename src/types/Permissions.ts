import { infer as inferation, stringFormat } from "zod/mini";

export const permissionKey = stringFormat("permissionKey", /^(command).\w+$/, {
    error: "Invalid permissions key",
});

export type permissionKey = inferation<typeof permissionKey>;

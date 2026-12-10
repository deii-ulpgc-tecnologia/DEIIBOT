import { permissionKey } from "@/types/Permissions";
import { snowflake } from "@/types/Snowflake";
import fs from "node:fs";
import path from "node:path";
import { infer as inferation, array, object, record, string, prettifyError } from "zod/mini";

const config = object({
    roles: record(
        string(),
        object({
            id: snowflake,
            label: string(),
        }),
    ),
    permissions: record(permissionKey, array(string())),
    welcomeChannel: snowflake,
    newsChannel: snowflake,
    generalChannel: snowflake,
});

export function loadSettings(relativePath = "settings.json"): inferation<typeof config> {
    const fullPath = path.resolve(process.cwd(), relativePath);

    if (!fs.existsSync(fullPath)) {
        throw new Error(`[Config] No se encontró el archivo de configuración en: ${fullPath}`);
    }

    let rawContent: string;
    try {
        rawContent = fs.readFileSync(fullPath, "utf-8");
    } catch (error) {
        throw new Error(
            `[Config] Error al leer el archivo ${relativePath}: ${(error as Error).message}`,
            { cause: error },
        );
    }

    let parsedData: unknown;
    try {
        parsedData = JSON.parse(rawContent);
    } catch {
        throw new Error(`[Config] El archivo ${relativePath} no contiene un JSON válido.`);
    }

    const result = config.safeParse(parsedData);

    if (!result.success)
        throw new Error(
            `[Config] Configuración inválida en ${relativePath}:\n${prettifyError(result.error)}`,
        );

    return result.data;
}

import { Client } from "discord.js";

const formatError = (err: unknown): string =>
    err instanceof Error ? (err.stack ?? err.message) : String(err);

export function antiCrash(client: Client): void {
    process.on("unhandledRejection", (reason, promise) => {
        console.error("[AntiCrash] unhandledRejection:");
        console.error("Razón:", formatError(reason));
        console.error("Promesa:", promise);
    });

    process.on("uncaughtException", (error, origin) => {
        console.error(`[AntiCrash] uncaughtException (${origin}):`);
        console.error(formatError(error));
    });

    process.on("uncaughtExceptionMonitor", (error, origin) => {
        console.error(`[AntiCrash] uncaughtExceptionMonitor (${origin}):`, error.message);
    });

    process.on("warning", (warning) => {
        console.warn(`[AntiCrash] warning: ${warning.name} - ${warning.message}`);
    });

    client.on("error", (error) => {
        console.error("[Client] error:", formatError(error));
    });

    client.on("warn", (info) => {
        console.warn("[Client] warn:", info);
    });

    client.on("shardError", (error, shardId) => {
        console.error(`[Shard ${shardId}] error:`, formatError(error));
    });

    client.on("shardDisconnect", (event, shardId) => {
        console.warn(`[Shard ${shardId}] desconectado (código ${event.code})`);
    });

    client.on("shardReconnecting", (shardId) => {
        console.log(`[Shard ${shardId}] reconectando...`);
    });

    client.on("shardResume", (shardId, replayedEvents) => {
        console.log(`[Shard ${shardId}] reanudado (${replayedEvents} eventos repetidos)`);
    });

    client.on("invalidated", () => {
        console.error(
            "[Client] Sesión invalidada. Cerrando para que el gestor de procesos reinicie.",
        );
        process.exit(1);
    });

    const shutdown = async (signal: string) => {
        console.log(`[AntiCrash] ${signal} recibido, cerrando...`);
        await client.destroy();
        process.exit(0);
    };

    process.on("SIGINT", () => void shutdown("SIGINT"));
    process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

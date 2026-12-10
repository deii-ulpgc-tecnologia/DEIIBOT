import { loadEnvFile } from "node:process";
import { Client, Events, GatewayIntentBits, Collection } from "discord.js";
import { Command } from "@/types/Command";
import { Event } from "@/types/Event";
import { Button } from "@/types/Button";
import { Modal } from "@/types/Modal";
import { globSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

loadEnvFile(".env");

class Bot {
    private readonly client: Client;

    public readonly commands = new Collection<string, Command>();
    public readonly events = new Collection<string, Event>();
    public readonly buttons = new Collection<string, Button>();
    public readonly modals = new Collection<string, Modal>();

    constructor() {
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
            ],
        });

        this.registerEvents();
    }

    async start() {
        if (!process.env.TOKEN) {
            throw new Error("TOKEN is not defined in the environment variables.");
        }
        await this.client.login(process.env.TOKEN);
    }

    private registerEvents() {
        this.client.once(Events.ClientReady, (readyClient) => {
            console.log(`Ready! Logged in as ${readyClient.user.tag}`);
        });
    }

    private async loadModals() {
        console.log("Cargando modales...");

        this.modals.clear();
        const modalsPath = path.join(import.meta.dirname, "events");
        const files = globSync(`${modalsPath}/**/*.{ts,js}`);

        if (files.length) {
            for (const file of files) {
                try {
                    const moduleUrl = pathToFileURL(path.resolve(file)).href;
                    // oxlint-disable-next-line no-await-in-loop
                    const modal = (await import(moduleUrl)).default as Modal;
                    const name = path.basename(moduleUrl);
                    this.modals.set(name, modal);
                } catch (error) {
                    console.error(error);
                }
            }
        }

        console.log("Modales cargadas");
    }
}

const bot = new Bot();
bot.start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

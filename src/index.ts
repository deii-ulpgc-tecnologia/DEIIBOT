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

    private async loadButtons() {
        console.log("Cargando botones...");

        this.buttons.clear();
        const buttonsPath = path.join(import.meta.dirname, "events");
        const files = globSync(`${buttonsPath}/**/*.{ts,js}`);

        if (files.length) {
            for (const file of files) {
                try {
                    const moduleUrl = pathToFileURL(path.resolve(file)).href;
                    // oxlint-disable-next-line no-await-in-loop
                    const button = (await import(moduleUrl)).default as Button;
                    const name = path.parse(file).name;
                    this.buttons.set(name, button);
                } catch (error) {
                    console.error(error);
                }
            }
        }

        console.log("Botones cargados");
    }
}

const bot = new Bot();
bot.start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

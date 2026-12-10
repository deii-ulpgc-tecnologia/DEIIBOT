import { loadEnvFile } from "node:process";
import { Client, Events, GatewayIntentBits, Collection, ClientEvents } from "discord.js";
import { Command } from "@/types/Command";
import { Event } from "@/types/Event";
import { Button } from "@/types/Button";
import { Modal } from "@/types/Modal";
import { globSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { lowerFirst } from "@/lib/StringUtils";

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

    private async loadEvents() {
        console.log("Cargando eventos...");

        this.events.clear();
        const eventsPath = path.join(import.meta.dirname, "events");
        const files = globSync(`/${eventsPath}}/**/*.{ts,js}`);

        if (files.length) {
            for (const file of files) {
                try {
                    const moduleUrl = pathToFileURL(path.resolve(file)).href;
                    // oxlint-disable-next-line no-await-in-loop
                    const event = (await import(moduleUrl)).default as Event;
                    const name = lowerFirst(path.parse(file).name);
                    this.events.set(name, event);

                    const handler = (...args: any[]) =>
                        event.run(
                            {
                                client: this.client,
                                collections: {
                                    commands: this.commands,
                                    events: this.events,
                                    buttons: this.buttons,
                                    modals: this.modals,
                                },
                                config: {},
                            },
                            ...(args as ClientEvents[keyof ClientEvents]),
                        );

                    if (event.once) {
                        this.client.once(name, handler);
                    } else {
                        this.client.on(name, handler);
                    }
                } catch (error) {
                    console.error(error);
                }
            }
        }

        console.log("Eventos cargados");
    }
}

const bot = new Bot();
bot.start().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});

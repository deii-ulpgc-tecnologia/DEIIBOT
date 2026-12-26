import type { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import type { AutocompleteInteraction } from "discord.js";
import { BotData } from "@/types/BotData";

export interface Command {
    data: SlashCommandBuilder;
    permission?: string[];
    category?: string;
    run(botData: BotData, interaction: ChatInputCommandInteraction): Promise<void>;
    autocomplete?: (botData: BotData, interaction: AutocompleteInteraction) => Promise<void>;
}

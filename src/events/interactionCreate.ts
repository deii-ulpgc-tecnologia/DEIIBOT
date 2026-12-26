// src/events/interactionCreate.ts
import { ClientEvents, Events, Interaction, MessageFlags, RepliableInteraction } from "discord.js";
import type { BotData } from "@/types/BotData";
import type { Event } from "@/types/Event";

function hasPermission(
    interaction: Interaction,
    required: string[] | undefined,
    config: BotData["config"],
): boolean {
    if (!required?.length) return true;
    if (!interaction.inCachedGuild()) return false;

    const permissions = config.permissions as Record<string, string[] | undefined>;

    return required.some((key) =>
        permissions[key]?.some((roleId) => interaction.member.roles.cache.has(roleId)),
    );
}

async function replyEphemeral(interaction: RepliableInteraction, content: string) {
    if (interaction.deferred && !interaction.replied && interaction.ephemeral !== null) {
        await interaction.editReply({ content });
    } else if (interaction.deferred || interaction.replied) {
        await interaction.followUp({ content, flags: MessageFlags.Ephemeral });
    } else {
        await interaction.reply({ content, flags: MessageFlags.Ephemeral });
    }
}

export default {
    once: false,
    async run(botData, ...args) {
        const [interaction] = args as ClientEvents[Events.InteractionCreate];
        const { commands, buttons, modals } = botData.collections;
        try {
            if (interaction.isAutocomplete()) {
                const command = commands.get(interaction.commandName);
                if (
                    !command?.autocomplete ||
                    !hasPermission(interaction, command.permission, botData.config)
                ) {
                    await interaction.respond([]);
                    return;
                }
                await command.autocomplete(botData, interaction);
            } else if (interaction.isChatInputCommand()) {
                const command = commands.get(interaction.commandName);
                if (!command) {
                    await replyEphemeral(interaction, "Este comando no está disponible.");
                    return;
                }
                if (!hasPermission(interaction, command.permission, botData.config)) {
                    await replyEphemeral(interaction, "No tienes permiso para usar este comando.");
                    return;
                }
                await command.run(botData, interaction);
            } else if (interaction.isButton()) {
                const button = buttons.get(interaction.customId.split(":")[0]!);
                if (!button) {
                    await replyEphemeral(interaction, "Este botón ya no está disponible.");
                    return;
                }
                await button.run(botData, interaction);
            } else if (interaction.isModalSubmit()) {
                const modal = modals.get(interaction.customId.split(":")[0]!);
                if (!modal) {
                    await replyEphemeral(interaction, "Este formulario ya no está disponible.");
                    return;
                }
                await modal.run(botData, interaction);
            }
        } catch (error) {
            console.error(error);

            try {
                if (interaction.isAutocomplete()) {
                    if (!interaction.responded) await interaction.respond([]);
                } else if (interaction.isRepliable()) {
                    await replyEphemeral(
                        interaction,
                        "Ha ocurrido un error al procesar la interacción.",
                    );
                }
            } catch (replyError) {
                console.error(replyError);
            }
        }
    },
} satisfies Event;

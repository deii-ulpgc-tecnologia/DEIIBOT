import { EmbedBuilder } from "discord.js";

/** Content displayed in a FAQ embed. Links must use HTTP or HTTPS. */
export interface FaqData {
    title: string;
    description: string;
    fields?: ReadonlyArray<{
        name: string;
        value: string;
        inline?: boolean;
    }>;
    links?: ReadonlyArray<{
        label: string;
        url: string;
    }>;
}

const FAQ_COLOR = 0x003b70;
const FAQ_FOOTER = "Delegación de Estudiantes de Ingeniería Informática · ULPGC";

/** Build a consistently styled Discord embed from FAQ content. */
export function createFaqEmbed({
    title,
    description,
    fields = [],
    links = [],
}: FaqData): EmbedBuilder {
    const embed = new EmbedBuilder()
        .setColor(FAQ_COLOR)
        .setTitle(title)
        .setDescription(description)
        .setFooter({ text: FAQ_FOOTER });

    if (fields.length > 0) {
        embed.addFields(fields.map(({ name, value, inline }) => ({ name, value, inline })));
    }

    if (links.length > 0) {
        const lines = links.map(({ label, url }) => {
            const parsedUrl = new URL(url);
            if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
                throw new TypeError("FAQ links must use HTTP or HTTPS.");
            }
            const safeLabel = label
                .replace(/\\/g, "\\\\")
                .replace(/\[/g, "\\[")
                .replace(/\]/g, "\\]");
            return `[${safeLabel}](<${parsedUrl.href}>)`;
        });
        embed.addFields({ name: "Enlaces", value: lines.join("\n") });
    }

    return embed;
}

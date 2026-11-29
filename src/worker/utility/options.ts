import {
    type APIApplicationCommandInteraction,
    type APIApplicationCommandInteractionDataBasicOption,
    type APIApplicationCommandInteractionDataChannelOption,
    type APIApplicationCommandInteractionDataOption,
    type APIApplicationCommandInteractionDataSubcommandGroupOption,
    type APIApplicationCommandInteractionDataSubcommandOption,
    type APIAttachment,
    type APIChatInputApplicationCommandInteractionData,
    type APIInteractionDataResolved,
    type APIInteractionDataResolvedChannel,
    type APIInteractionDataResolvedGuildMember,
    type APIRole,
    type APIUser,
    ApplicationCommandOptionType,
    ApplicationCommandType,
} from "discord-api-types/v10";

type BasicOption = APIApplicationCommandInteractionDataBasicOption;

export type ResolvedMember = APIInteractionDataResolvedGuildMember & {
    user?: APIUser;
};

export type ResolvedMentionable = APIUser | APIRole | ResolvedMember;

function isChatInputData(
    data: APIApplicationCommandInteraction["data"],
): data is APIChatInputApplicationCommandInteractionData {
    return data.type === ApplicationCommandType.ChatInput;
}

export class WorkerCommandOptions {
    private readonly options: BasicOption[];
    private readonly resolved: APIInteractionDataResolved | undefined;
    private readonly subcommandGroupName: string | null = null;
    private readonly subcommandName: string | null = null;

    constructor(interaction: APIApplicationCommandInteraction) {
        if (!isChatInputData(interaction.data)) {
            this.options = [];
            this.resolved = undefined;
            return;
        }

        this.resolved = interaction.data.resolved;

        const rawOptions: APIApplicationCommandInteractionDataOption[] =
            interaction.data.options ?? [];

        const first = rawOptions[0];
        if (first?.type === ApplicationCommandOptionType.SubcommandGroup) {
            const group = first as APIApplicationCommandInteractionDataSubcommandGroupOption;
            this.subcommandGroupName = group.name;
            const sub = group.options?.[0];
            if (sub) {
                this.subcommandName = sub.name;
                this.options = (sub.options ?? []) as BasicOption[];
            } else {
                this.options = [];
            }
        } else if (first?.type === ApplicationCommandOptionType.Subcommand) {
            const sub = first as APIApplicationCommandInteractionDataSubcommandOption;
            this.subcommandName = sub.name;
            this.options = (sub.options ?? []) as BasicOption[];
        } else {
            this.options = rawOptions as BasicOption[];
        }
    }

    public getSubcommandGroup(required?: boolean): string | null {
        if (!this.subcommandGroupName && required) {
            throw new Error("Missing required subcommand group");
        }
        return this.subcommandGroupName;
    }

    public getSubcommand(required?: boolean): string | null {
        if (!this.subcommandName && required) {
            throw new Error("Missing required subcommand");
        }
        return this.subcommandName;
    }

    private findOption<T extends ApplicationCommandOptionType>(
        name: string,
        type: T,
    ): Extract<BasicOption, { type: T }> | undefined {
        return this.options.find(
            (opt): opt is Extract<BasicOption, { type: T }> =>
                opt.name === name && opt.type === type,
        );
    }

    private resolveOrThrow<T>(
        value: T | null,
        name: string,
        required?: boolean,
    ): T | null {
        if (value === null || value === undefined) {
            if (required) {
                throw new Error(`Missing required option: ${name}`);
            }
            return null;
        }
        return value;
    }

    public getString(name: string, required: true): string;
    public getString(name: string, required?: boolean): string | null;
    public getString(name: string, required?: boolean): string | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.String);
        const value = typeof opt?.value === "string" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
    }

    public getInteger(name: string, required: true): number;
    public getInteger(name: string, required?: boolean): number | null;
    public getInteger(name: string, required?: boolean): number | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Integer);
        const value = typeof opt?.value === "number" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
    }

    public getNumber(name: string, required: true): number;
    public getNumber(name: string, required?: boolean): number | null;
    public getNumber(name: string, required?: boolean): number | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Number);
        const value = typeof opt?.value === "number" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
    }

    public getBoolean(name: string, required: true): boolean;
    public getBoolean(name: string, required?: boolean): boolean | null;
    public getBoolean(name: string, required?: boolean): boolean | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Boolean);
        const value = typeof opt?.value === "boolean" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
    }

    public getChannel(
        name: string,
        required: true,
    ): APIApplicationCommandInteractionDataChannelOption["value"] & string;
    public getChannel(name: string, required?: boolean): string | null;
    public getChannel(name: string, required?: boolean): string | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Channel);
        const value = typeof opt?.value === "string" ? opt.value : null;
        return this.resolveOrThrow(value, name, required);
    }

    public getResolvedChannel(
        name: string,
    ): APIInteractionDataResolvedChannel | null {
        const channelId = this.getChannel(name, false);
        if (!channelId || !this.resolved?.channels) return null;
        return this.resolved.channels[channelId] ?? null;
    }

    public getUser(name: string, required: true): APIUser;
    public getUser(name: string, required?: boolean): APIUser | null;
    public getUser(name: string, required?: boolean): APIUser | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.User);
        const user = opt ? (this.resolved?.users?.[opt.value] ?? null) : null;
        return this.resolveOrThrow(user, name, required);
    }

    public getMember(name: string, required: true): ResolvedMember;
    public getMember(name: string, required?: boolean): ResolvedMember | null;
    public getMember(name: string, required?: boolean): ResolvedMember | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.User);
        if (!opt) return this.resolveOrThrow(null, name, required);

        const member = this.resolved?.members?.[opt.value];
        if (!member) return this.resolveOrThrow(null, name, required);

        const user = this.resolved?.users?.[opt.value];
        return this.resolveOrThrow(
            user ? { ...member, user } : member,
            name,
            required,
        );
    }

    public getRole(name: string, required: true): APIRole;
    public getRole(name: string, required?: boolean): APIRole | null;
    public getRole(name: string, required?: boolean): APIRole | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Role);
        const role = opt ? (this.resolved?.roles?.[opt.value] ?? null) : null;
        return this.resolveOrThrow(role, name, required);
    }

    public getAttachment(name: string, required: true): APIAttachment;
    public getAttachment(name: string, required?: boolean): APIAttachment | null;
    public getAttachment(name: string, required?: boolean): APIAttachment | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Attachment);
        const attachment = opt
            ? (this.resolved?.attachments?.[opt.value] ?? null)
            : null;
        return this.resolveOrThrow(attachment, name, required);
    }

    public getMentionable(name: string, required: true): ResolvedMentionable;
    public getMentionable(
        name: string,
        required?: boolean,
    ): ResolvedMentionable | null;
    public getMentionable(
        name: string,
        required?: boolean,
    ): ResolvedMentionable | null {
        const opt = this.findOption(name, ApplicationCommandOptionType.Mentionable);
        if (!opt) return this.resolveOrThrow(null, name, required);

        const id = opt.value;
        const member = this.resolved?.members?.[id];
        const user = this.resolved?.users?.[id];
        const role = this.resolved?.roles?.[id];

        if (member) {
            return user ? { ...member, user } : member;
        }
        if (user) return user;
        if (role) return role;

        return this.resolveOrThrow(null, name, required);
    }
}
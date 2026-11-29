import type { Request as WorkerRequest, ExecutionContext } from "@cloudflare/workers-types"
import { verifyKey } from "discord-interactions";
import {
  InteractionResponseType,
  InteractionType,
  type APIInteraction,
} from "discord-api-types/v10";

interface Env {
    DISCORD_PUBLIC_KEY: string;
}

async function verifyDiscordRequest(request: WorkerRequest, env: Env): Promise<{ isValid: boolean; interaction?: APIInteraction }> {
    const signature = request.headers.get('x-signature-ed25519');
    const timestamp = request.headers.get('x-signature-timestamp');

    const body = await request.text();

    const isValidRequest =
        signature &&
        timestamp &&
        (await verifyKey(body, signature, timestamp, env.DISCORD_PUBLIC_KEY));
    if (!isValidRequest) {
        return { isValid: false };
    }

    return { interaction: JSON.parse(body), isValid: true };
}

export default {
    async fetch(request: WorkerRequest, env: Env, _ctx: ExecutionContext): Promise<Response> {
        if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
        if (!request.headers.get('content-type')?.includes('application/json')) return new Response('Bad request content type.', { status: 400 });
        const url = new URL(request.url);
        if (url.pathname !== '/interactions') return new Response('Not found', { status: 404 });

        const { isValid, interaction } = await verifyDiscordRequest(request, env);
        if (!isValid || !interaction) {
            return new Response('Bad request signature.', { status: 401 });
        }

        if (interaction.type === InteractionType.Ping) {
            return new Response(JSON.stringify({ type: InteractionResponseType.Pong }), {
                headers: { 'Content-Type': 'application/json' },
            });
        }

        if (interaction.type === InteractionType.ApplicationCommand) {
            switch (interaction.data.name) {
                case 'fun': {
                    const { execute } = await import('./commands/fun');
                    return await execute(interaction);
                }
                default:
                    return Response.json({ error: 'Unknown command' }, { status: 400 });
            }
        }

        return Response.json({});
    },
};
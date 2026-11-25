/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

import { fetchServers } from './fetchServers';

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);
		switch (url.pathname) {
			case '/data':
				const { success } = await env.l4d2_cache_ratelimit.limit({ key: url.pathname });
				if (!success) {
					return new Response(JSON.stringify({ error: 'rate limit exceeded', message: 'please try again later', code: 429 }), {
						headers: { 'content-type': 'application/json' },
						status: 429,
					});
				}
				return new Response(await fetchServers(env), { headers: { 'content-type': 'application/json' } });
			default:
				return new Response('Not Found', { status: 404 });
		}
	},
} satisfies ExportedHandler<Env>;

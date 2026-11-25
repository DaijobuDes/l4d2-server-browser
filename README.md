# L4D2 Server browser

## Local deployment

Copy `.env.example` to `.env` and add an API key from Steam

<https://steamcommunity.com/dev/apikey>

and run `npm run dev`

## Production deployment

To deploy

```sh
npm ci
npx wrangler kv namespace create l4d2_steam_servers
```

and dont forget to add your `STEAM_API_KEY` to the workers dashboard.

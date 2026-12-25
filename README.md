# SkyWatch

A small weather app built with React and Vite. Type a city name and it shows the current weather from the OpenWeather API.

## Features

- Search the current weather by city name
- Press Enter or click **Get Weather** to search
- Shows city, weather description and temperature in Celsius

## Quick start

Requires Node 18 or newer.

```bash
git clone https://github.com/gaurav09x/SkyWatch.git
cd SkyWatch
npm install
cp .env.example .env
# edit .env and set VITE_OPENWEATHER_API_KEY
npm run dev
```

Open the URL that Vite prints (usually http://localhost:5173).

## API key

The app reads the key from the `VITE_OPENWEATHER_API_KEY` environment variable. Get a free key at https://openweathermap.org/api and put it in `.env`:

```dotenv
VITE_OPENWEATHER_API_KEY=your_key_here
```

`.env` is ignored by git. Vite exposes only variables that start with `VITE_` to the browser, so this key is still visible to users of the deployed app. Use it for local development, and do not commit it.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the app into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint on `.js` and `.jsx` files |

## Project layout

```text
SkyWatch/
  index.html
  vite.config.js
  src/
    main.jsx        React entry point
    App.jsx         the weather app component
    index.css       styles
  public/
```

## License

No license file yet. Ask the owner before you reuse the code.

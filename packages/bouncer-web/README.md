# Bouncer Web

`@zthun/bouncer-web` is the browser application for the Bouncer documentation
site. The current home page is a placeholder. The site builds to static files
and runs without a Bouncer proxy or backend service.

## Run Locally

From the repository root, install the workspace dependencies with
`yarn install`, then start the Vite development server.

```sh
yarn workspace @zthun/bouncer-web debug
```

Open [http://localhost:5173](http://localhost:5173).

## Build and Host

```sh
yarn workspace @zthun/bouncer-web build
```

Serve `packages/bouncer-web/dist` as the document root of a static web server.
Serve `index.html` for browser navigation paths so the app can render its own
404 page. The application loads its assets from the site root.

# Bouncer

Bouncer gives local development services a single entry point. It is a
configurable reverse proxy built with Node.js and TypeScript. It supports HTTP
and HTTPS listeners, routing by host and path, WebSocket upgrades, and redirects
from HTTP to HTTPS.

## Packages

| Package                                                  | Description                                                 |
| -------------------------------------------------------- | ----------------------------------------------------------- |
| [`@zthun/bouncer`](./packages/bouncer/README.md)         | Node.js library for building and embedding a reverse proxy. |
| [`@zthun/bouncer-cli`](./packages/bouncer-cli/README.md) | Loads configuration and starts the proxy listeners.         |
| [`@zthun/bouncer-web`](./packages/bouncer-web/README.md) | Browser application for the Bouncer documentation site.     |

## Getting Started

Install the CLI and follow the
[quick start](./packages/bouncer-cli/README.md#getting-started) to route
requests to local upstreams. The CLI guide also covers
[configuration discovery, routing, and HTTPS](./packages/bouncer-cli/README.md#configuration).

```sh
npm install --global @zthun/bouncer-cli
```

## Development

Use a current Node.js LTS release and the workspace's Yarn version. The
certificate tests also require the `openssl` executable on your PATH.

```sh
yarn install
yarn lint
yarn check
yarn test
yarn build
```

## License

Licensed under the [MIT License](./LICENSE).

# Bouncer Library

`@zthun/bouncer` provides the pieces for embedding a reverse proxy in a Node.js
application. Build listener settings, route HTTP requests and WebSocket
upgrades, and start HTTP or HTTPS listeners with your own handlers or TLS
credentials.

## Installation

Use a current Node.js LTS release. Install the library and the logger used in
the example.

```sh
npm install @zthun/bouncer @zthun/lumberjacky-log
```

If you use the self-signed certificate generator, make the `openssl` executable
available on your PATH.

## Example

Start your upstream on port 3000, save this example as `proxy.mjs`, and run
`node proxy.mjs`. Open http://localhost:8080/ to access the upstream through the
proxy.

```js
import {
  ZBouncerConfigServerBuilder,
  ZBouncerNodeServerFactoryHttp,
  ZBouncerRequestHandlerForward,
} from "@zthun/bouncer";
import { ZLoggerConsole } from "@zthun/lumberjacky-log";

const config = new ZBouncerConfigServerBuilder()
  .http()
  .port(8080)
  .path("localhost:8080", "/", "http://localhost:3000")
  .build();

const logger = new ZLoggerConsole(console);
const handler = new ZBouncerRequestHandlerForward(config.domains, logger);
const factory = new ZBouncerNodeServerFactoryHttp(config, handler);
await factory.create();
```

## Features

| Feature                                     | Description                                                      |
| ------------------------------------------- | ---------------------------------------------------------------- |
| [Configuration](./src/config/README.md)     | Build listener settings or discover them with Cosmiconfig.       |
| [Request Handling](./src/request/README.md) | Forward requests and upgrades or redirect them to HTTPS and WSS. |
| [Proxy Servers](./src/server/README.md)     | Create and manage HTTP and HTTPS listeners.                      |
| [Certificates](./src/cert/README.md)        | Supply TLS credentials or generate a self-signed certificate.    |

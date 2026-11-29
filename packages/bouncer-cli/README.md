# Bouncer CLI

`bouncer-cli` loads a configuration file and starts a reverse proxy for HTTP and
HTTPS requests and WebSocket upgrades. Configure an upstream for each host and
path, or use an HTTP listener to redirect clients to HTTPS.

## Installation

Use a current Node.js LTS release. For HTTPS listeners, make the `openssl`
executable available on your PATH.

```sh
npm install --global @zthun/bouncer-cli
```

To install it in a project, use `npm install --save-dev @zthun/bouncer-cli` and
run it from the project directory with `npm exec -- bouncer-cli`.

## Getting Started

Create a `.config/bouncerrc.mjs` file in your project.

```js
export default {
  servers: [
    {
      type: "http",
      port: 8080,
      domains: {
        "localhost:8080": {
          "/": "http://localhost:3000",
          "/api": "http://localhost:4000",
          "/private": null,
        },
      },
    },
  ],
};
```

Start your upstream services on ports 3000 and 4000, then run the CLI from your
project directory.

```sh
bouncer-cli
```

Requests to http://localhost:8080/ are forwarded to port 3000. Requests to
http://localhost:8080/api/users are forwarded to port 4000 at `/api/users`.
Requests to `/private` and its subpaths receive a 404 response. Verify the
blocked route with `curl -i http://localhost:8080/private`.

## Configuration

Running `bouncer-cli` starts the configured listeners directly. All settings
come from the configuration file. The CLI defines no subcommands or flags.

The CLI uses Cosmiconfig to search under the name `bouncer`, starting in the
current directory and looking in parent directories before checking the user's
global configuration directory. It uses the first match. Common locations
include the `bouncer` property in `package.json`, `.bouncerrc`,
`.config/bouncerrc.mjs`, and `bouncer.config.mjs`. If no configuration is found,
the CLI starts no servers.

The top-level `servers` array defaults to empty. Each entry accepts the
following settings.

| Setting    | Type                      | Default and behavior                                                                                                     |
| ---------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `type`     | `"http" \| "https"`       | `"http"`. Selects the listener protocol.                                                                                 |
| `port`     | Number                    | 80 for HTTP or 443 for HTTPS. Use 0 to let the operating system choose a port.                                           |
| `handle`   | `"forward" \| "redirect"` | `"forward"`. Forwards traffic or sends a redirect.                                                                       |
| `domains`  | Object                    | `{}`. Maps each Host header value to an object whose keys are paths and whose values are upstream URL strings or `null`. |
| `security` | Object                    | Default certificate subject fields, listed below. Applies to HTTPS listeners.                                            |

Entries with the same `type` merge into a single listener. Later settings
override earlier values where they overlap, and route maps merge by host and
path. The CLI starts at most one HTTP listener and one HTTPS listener. Both
listen on all interfaces by default.

### Routing

Domain keys must match the incoming `Host` header exactly, including the port
when present. The proxy checks the requested path, then each parent path, down
to `/`, and uses the first mapping it finds. A `null` mapping blocks that path
and its subpaths unless a more specific mapping exists. Unmapped hosts and paths
receive a 404 response.

The proxy appends the full normalized request path and query string to the
upstream URL. With a mapping for `/api`, a request for `/api/users` still
reaches the upstream at `/api/users`. WebSocket upgrades use the same routing
rules.

### HTTPS and Redirects

The CLI generates a self-signed certificate valid for one day when each HTTPS
listener starts. Clients must explicitly trust or accept the certificate. Each
`security` field is an optional string in the configuration file.

| Field          | Default                 | Certificate subject field |
| -------------- | ----------------------- | ------------------------- |
| `organization` | `"Developer Proxy Org"` | Organization name         |
| `country`      | `"US"`                  | Two-letter country code   |
| `state`        | `"California"`          | State or province         |
| `city`         | `"Irvine"`              | City or locality          |
| `domain`       | `"localhost"`           | Common name               |

Set `handle` to `"redirect"` for an HTTP listener to send a 308 redirect to
HTTPS. Upgrade requests receive a 308 redirect to WSS. Both redirects preserve
the incoming host, explicit port, path, and query string. The
[repository configuration](../../.config/bouncerrc.mjs) shows this setup using
the default HTTP and HTTPS ports.

## Docker

The [published image](https://hub.docker.com/r/zthun/bouncer-cli) exposes ports
80 and 443. For the example above, publish port 8080 and mount the configuration
into the container's working directory. Use upstream addresses reachable from
the container. For example, use the upstream service names on a shared Docker
network when those services also run in containers.

```sh
docker run --rm --publish 127.0.0.1:8080:8080 \
  --workdir /etc/bouncer \
  --mount "type=bind,source=$(pwd)/.config/bouncerrc.mjs,target=/etc/bouncer/.config/bouncerrc.mjs,readonly" \
  zthun/bouncer-cli
```

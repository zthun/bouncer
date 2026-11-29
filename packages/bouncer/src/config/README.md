# Configuration

Build listener settings in code or discover them with Cosmiconfig. The
configuration builder groups listeners by protocol. When multiple entries share
a protocol, later values take precedence and routes merge by host and path.

## Exports

| Export                                                   | Kind       | Description                                                                   |
| -------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------- |
| [`IZBouncerConfig`](./config.mts)                        | Interface  | The collection of listeners to start.                                         |
| [`ZBouncerConfigBuilder`](./config.mts)                  | Class      | Builds a configuration with up to one listener per protocol.                  |
| [`IZBouncerConfigSearch`](./config-search.mts)           | Interface  | Defines asynchronous configuration discovery by application name.             |
| [`ZBouncerConfigSearch`](./config-search.mts)            | Class      | Discovers Bouncer configuration with Cosmiconfig.                             |
| [`IZBouncerConfigSecurity`](./config-security.mts)       | Interface  | The subject fields for a self-signed certificate.                             |
| [`ZBouncerConfigSecurityBuilder`](./config-security.mts) | Class      | Builds certificate subject settings with local development defaults.          |
| [`IZBouncerConfigServer`](./config-server.mts)           | Interface  | The settings for one listener.                                                |
| [`ZBouncerConfigServerBuilder`](./config-server.mts)     | Class      | Builds listener settings and merges route and certificate subject maps.       |
| [`ZBouncerConfigServerType`](./config-server.mts)        | Enum       | Selects HTTP or HTTPS.                                                        |
| [`ZBouncerConfigServerHandle`](./config-server.mts)      | Enum       | Selects forwarding or redirect handling in the CLI.                           |
| [`ZBouncerDomainMap`](./config-server.mts)               | Type alias | Maps Host header values and request paths to upstream URLs or blocked routes. |

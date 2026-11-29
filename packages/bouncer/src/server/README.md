# Proxy Servers

Create HTTP or HTTPS listeners with a request handler. The factories return
listening Node.js servers that you can manage directly or pass control to
`ZBouncerServer` for lifecycle logging.

## Exports

| Export                                                              | Kind       | Description                                                                      |
| ------------------------------------------------------------------- | ---------- | -------------------------------------------------------------------------------- |
| [`NodeServerLike`](./node-server-factory.mts)                       | Type alias | A Node.js HTTP or HTTPS server.                                                  |
| [`IZBouncerNodeServerFactory`](./node-server-factory.mts)           | Interface  | Defines a named factory that starts a Node.js server.                            |
| [`ZBouncerNodeServerFactoryHttp`](./node-server-factory-http.mts)   | Class      | Creates an HTTP listener, defaulting to port 80.                                 |
| [`ZBouncerNodeServerFactoryHttps`](./node-server-factory-https.mts) | Class      | Creates an HTTPS listener with supplied TLS credentials, defaulting to port 443. |
| [`IZBouncerServer`](./server.mts)                                   | Interface  | Defines the operations to start, stop, and check a listener.                     |
| [`ZBouncerServer`](./server.mts)                                    | Class      | Manages a listener and logs lifecycle events and startup errors.                 |

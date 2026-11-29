# Request Handling

Choose a handler when creating a proxy listener. The forwarding handler uses the
incoming Host header and path to route HTTP requests and WebSocket upgrades. The
redirect handler sends clients to HTTPS or WSS at the same host, port, path, and
query.

## Exports

| Export                                                             | Kind      | Description                                                     |
| ------------------------------------------------------------------ | --------- | --------------------------------------------------------------- |
| [`IZBouncerRequestHandler`](./request-handler.mts)                 | Interface | Defines callbacks for regular requests and WebSocket upgrades.  |
| [`ZBouncerRequestHandlerForward`](./request-handler-forward.mts)   | Class     | Routes requests and upgrades to an upstream service.            |
| [`ZBouncerRequestHandlerRedirect`](./request-handler-redirect.mts) | Class     | Sends 308 redirects to HTTPS for requests and WSS for upgrades. |

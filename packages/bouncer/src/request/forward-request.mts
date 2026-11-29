import type { ClientRequest, OutgoingHttpHeaders } from "node:http";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";

import { firstTruthy } from "@zthun/helpful-fn";

/** Method and headers for an outgoing proxy request. */
export interface ForwardRequestOptions {
  /** The outgoing request method. Defaults to `GET`. */
  method?: string;
  /** The headers to send. The upstream URL supplies the Host header. */
  headers?: OutgoingHttpHeaders;
}

function isSecure(protocol: string) {
  return ["https:", "wss:"].includes(protocol);
}

export function forwardRequest(
  { protocol, port, hostname, pathname, search, host }: URL,
  { headers, method = "GET" }: ForwardRequestOptions = {},
): ClientRequest {
  const secure = isSecure(protocol);
  const proxy = secure ? httpsRequest : httpRequest;
  const defaultPort = secure ? 443 : 80;
  const _port = firstTruthy(defaultPort, Number(port));

  return proxy({
    hostname,
    port: _port,
    path: `${pathname}${search}`,
    method,
    headers: {
      ...headers,
      host,
    },
  });
}

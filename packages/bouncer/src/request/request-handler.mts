import type { IncomingMessage, ServerResponse } from "node:http";
import type { Duplex } from "node:stream";

/**
 * Handles HTTP requests and WebSocket upgrades for a proxy listener.
 */
export interface IZBouncerRequestHandler {
  /**
   * Handles an incoming request.
   *
   * @param req -
   *        The incoming request message.
   * @param res -
   *        The response used to send headers and content to the client.
   */
  handle(req: IncomingMessage, res: ServerResponse): void;

  /**
   * Handles a WebSocket upgrade request.
   *
   * @param req -
   *        The incoming request message.
   * @param socket -
   *        The socket being upgraded.
   * @param head -
   *        Bytes already read from the socket after the request headers.
   */
  upgrade(req: IncomingMessage, socket: Duplex, head: Buffer): void;
}

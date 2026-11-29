import type { Server as HttpServer } from "node:http";
import type { Server as HttpsServer } from "node:https";

/**
 * A Node.js HTTP or HTTPS server.
 */
export type NodeServerLike = HttpServer | HttpsServer;

/**
 * Creates a Node.js server for use with the proxy lifecycle wrapper.
 */
export interface IZBouncerNodeServerFactory {
  /**
   * The server name used in lifecycle logs. The built-in factories use
   * `Http` and `Https`.
   */
  readonly name: string;

  /**
   * Creates the server and starts listening.
   *
   * @returns
   *        A promise that resolves to the listening server.
   * @throws
   *        The promise rejects if the server fails to start.
   */
  create(): Promise<NodeServerLike>;
}

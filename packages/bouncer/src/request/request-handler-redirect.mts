import type { IncomingMessage, ServerResponse } from "node:http";
import type { Duplex } from "node:stream";

import { firstDefined, firstTruthy } from "@zthun/helpful-fn";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";

import type { IZBouncerRequestHandler } from "./request-handler.mjs";
import { Eol, Eos, Http, Redirect, RedirectMsg } from "./request-status.mjs";

/**
 * Redirects HTTP requests to HTTPS and WebSocket upgrades to WSS.
 */
export class ZBouncerRequestHandlerRedirect implements IZBouncerRequestHandler {
  private _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param logger -
   *        The logger for redirects.
   */
  public constructor(logger: IZLogger) {
    this._logger = new ZLoggerContext("ZBouncerRequestHandlerRedirect", logger);
  }

  /**
   * Sends a 308 redirect to the same host and request target over HTTPS.
   *
   * @param req -
   *        The incoming request.
   * @param res -
   *        The response to the client.
   */
  public handle(req: IncomingMessage, res: ServerResponse): void {
    const path = firstTruthy("/", req.url);
    const host = firstDefined("", req.headers.host);
    const location = `https://${host}${path}`;
    const message = `Redirecting ${host}${path} to ${location}`;

    this._logger.log(new ZLogEntryBuilder().info().message(message).build());
    res.writeHead(308, { Location: location }).end();
  }

  /**
   * Writes a 308 redirect to the WSS URL and closes the client socket.
   *
   * @param req -
   *        The incoming upgrade request.
   * @param socket -
   *        The client socket receiving the redirect.
   */
  public upgrade(req: IncomingMessage, socket: Duplex): void {
    const path = firstTruthy("/", req.url);
    const host = firstDefined("", req.headers.host);
    const location = `wss://${host}${path}`;
    const message = `Redirecting upgrade ${host}${path} to ${location}`;
    const to = `Location: ${location}`;

    this._logger.log(new ZLogEntryBuilder().info().message(message).build());
    socket.write(`${Http} ${Redirect} ${RedirectMsg}${Eol}${to}${Eos}`);
    socket.destroy();
  }
}

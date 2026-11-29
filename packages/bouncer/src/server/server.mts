import { createError } from "@zthun/helpful-fn";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";

import type {
  IZBouncerNodeServerFactory,
  NodeServerLike,
} from "./node-server-factory.mjs";

/** Controls the lifecycle of one proxy listener. */
export interface IZBouncerServer {
  /** Resolves to whether the wrapper has a started server. */
  running(): Promise<boolean>;

  /** Starts the listener if it has yet to start. */
  start(): Promise<void>;

  /** Stops the listener if it is running. */
  stop(): Promise<void>;
}

/** Starts and stops the listener supplied by a Node.js server factory. */
export class ZBouncerServer implements IZBouncerServer {
  private _log: IZLogger;
  private _server: NodeServerLike | null = null;

  /**
   * Initializes a new instance of this object.
   *
   * @param _factory -
   *        The factory that creates the listening Node.js server.
   * @param log -
   *        The logger for lifecycle events and startup errors.
   */
  public constructor(
    private readonly _factory: IZBouncerNodeServerFactory,
    log: IZLogger,
  ) {
    this._log = new ZLoggerContext("ZBouncerServer", log);
  }

  /** {@inheritDoc IZBouncerServer.running} */
  public running(): Promise<boolean> {
    return Promise.resolve(this._server != null);
  }

  /**
   * Starts the listener if it has yet to start. Logs errors from the factory.
   *
   * @returns
   *        A promise that resolves after the startup attempt. Use
   *        {@link ZBouncerServer.running} to check whether startup succeeded.
   */
  public async start(): Promise<void> {
    if (await this.running()) {
      return;
    }

    const { name } = this._factory;

    let msg = `Starting proxy server: ${name}`;
    this._log.log(new ZLogEntryBuilder().info().message(msg).build());

    try {
      this._server = await this._factory.create();

      msg = `Proxy server started: ${name}`;
      this._log.log(new ZLogEntryBuilder().info().message(msg).build());
    } catch (e) {
      const error = createError(e);
      const { message } = error;
      msg = `Failed to start proxy server: ${message}`;
      this._log.log(new ZLogEntryBuilder().error().message(msg).build());
    }
  }

  /**
   * Closes the current Node.js server.
   *
   * @returns
   *        A promise that resolves after the server's close callback runs, or
   *        immediately if the wrapper has no server.
   */
  public async stop(): Promise<void> {
    return new Promise<void>((resolve) => {
      if (this._server == null) {
        resolve();
        return;
      }

      this._server.close(() => {
        this._server = null;
        resolve();
      });
    });
  }
}

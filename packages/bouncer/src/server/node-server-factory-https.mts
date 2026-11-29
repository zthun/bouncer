import { createServer } from "node:https";

import { firstDefined } from "@zthun/helpful-fn";

import type { IZBouncerCertGenerator } from "../cert/cert-generator.mjs";
import type { IZBouncerConfigServer } from "../config/config-server.mjs";
import type { IZBouncerRequestHandler } from "../request/request-handler.mjs";
import type {
  IZBouncerNodeServerFactory,
  NodeServerLike,
} from "./node-server-factory.mjs";

/**
 * Creates a Node.js HTTPS listener using TLS credentials from a generator.
 */
export class ZBouncerNodeServerFactoryHttps implements IZBouncerNodeServerFactory {
  /** {@inheritDoc IZBouncerNodeServerFactory.name} */
  public name = "Https";

  /**
   * Initializes a new instance of this object.
   *
   * @param _config -
   *        The listener settings. The port defaults to 443.
   * @param _generator -
   *        The source of the key and certificate. The factory calls
   *        `generate()` each time it creates a server.
   * @param _handler -
   *        The handler for incoming requests and upgrades.
   */
  public constructor(
    private readonly _config: IZBouncerConfigServer,
    private readonly _generator: IZBouncerCertGenerator,
    private readonly _handler: IZBouncerRequestHandler,
  ) {}

  /**
   * Obtains TLS credentials and starts the HTTPS listener.
   *
   * @returns
   *        A promise that resolves to the listening HTTPS server.
   * @throws
   *        The promise rejects if obtaining credentials or starting the
   *        listener fails.
   */
  public async create(): Promise<NodeServerLike> {
    const certificate = await this._generator.generate();

    return new Promise((resolve, reject) => {
      const port = firstDefined(443, this._config.port);
      const handle = this._handler.handle.bind(this._handler);
      const upgrade = this._handler.upgrade.bind(this._handler);

      const https = createServer(certificate, handle)
        .once("error", reject)
        .listen(port, () => {
          https.removeListener("error", reject);
          https.on("upgrade", upgrade);

          resolve(https);
        });
    });
  }
}

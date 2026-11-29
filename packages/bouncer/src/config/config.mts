import { firstDefined, type ZDeepPartial } from "@zthun/helpful-fn";
import { castArray } from "lodash-es";

import {
  type IZBouncerConfigServer,
  ZBouncerConfigServerBuilder,
} from "./config-server.mjs";

/**
 * The configuration for a Bouncer instance.
 */
export interface IZBouncerConfig {
  /**
   * The listeners to start. The configuration builder combines entries by
   * protocol and gives later values precedence when fields overlap.
   */
  servers: IZBouncerConfigServer[];
}

/**
 * Builds a Bouncer configuration with at most one listener per protocol.
 */
export class ZBouncerConfigBuilder {
  private _http: IZBouncerConfigServer | undefined = undefined;
  private _https: IZBouncerConfigServer | undefined = undefined;

  private _assignServer(
    fallback: IZBouncerConfigServer,
    current: IZBouncerConfigServer | undefined,
    next: IZBouncerConfigServer,
  ) {
    return new ZBouncerConfigServerBuilder()
      .copy(firstDefined(fallback, current))
      .assign(next)
      .build();
  }

  private http(server: IZBouncerConfigServer) {
    this._http = this._assignServer(
      new ZBouncerConfigServerBuilder().http().build(),
      this._http,
      server,
    );
  }

  private https(server: IZBouncerConfigServer) {
    this._https = this._assignServer(
      new ZBouncerConfigServerBuilder().https().build(),
      this._https,
      server,
    );
  }

  /**
   * Adds or merges listener settings by protocol.
   *
   * @param server -
   *        A listener configuration or an array of configurations to merge
   *        in order. Each configuration must have a supported protocol.
   * @returns
   *        This builder.
   */
  public server(server: IZBouncerConfigServer | IZBouncerConfigServer[]) {
    // Servers are merged via their types.
    const assignments = castArray(server);

    assignments.forEach((server) => {
      this[server.type](server);
    });

    return this;
  }

  /**
   * Applies partial configuration and defaults new entries to HTTP.
   *
   * @param config -
   *        The configuration to merge, such as the contents of a Bouncer
   *        configuration file.
   *
   * @returns
   *        This object.
   */
  public assign(config: ZDeepPartial<IZBouncerConfig>) {
    const { servers = [] } = config;

    const definitions = servers
      .filter((s) => !!s)
      .map((s) => new ZBouncerConfigServerBuilder().assign(s).build());

    return this.server(definitions);
  }

  /**
   * Builds the configuration, listing HTTP before HTTPS when both are present.
   *
   * @returns
   *        A deep copy of the built configuration.
   */
  public build(): IZBouncerConfig {
    const servers = [this._http, this._https].filter((s) => !!s);

    return structuredClone({ servers });
  }
}

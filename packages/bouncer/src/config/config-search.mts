import { cosmiconfig } from "cosmiconfig";

import type { IZBouncerConfig } from "./config.mjs";
import { ZBouncerConfigBuilder } from "./config.mjs";

/**
 * Discovers and loads Bouncer configuration.
 */
export interface IZBouncerConfigSearch {
  /**
   * Searches for configuration by application name.
   *
   * @param name -
   *        The application name used to find the configuration.
   * @returns
   *        A promise that resolves to the loaded configuration, or a
   *        configuration with no servers when the search finds nothing.
   * @throws
   *        The promise rejects if discovery or loading fails.
   */
  search(name?: string): Promise<IZBouncerConfig>;
}

/**
 * Uses Cosmiconfig's global search strategy to discover Bouncer configuration.
 */
export class ZBouncerConfigSearch implements IZBouncerConfigSearch {
  /**
   * Searches for configuration from the current working directory.
   *
   * @param name -
   *        The Cosmiconfig application name. Defaults to `"bouncer"`.
   * @returns
   *        A promise that resolves to the discovered configuration with
   *        defaults applied, or a configuration with no servers if none is found.
   * @throws
   *        The promise rejects if discovery, loading, or applying the
   *        configuration fails.
   */
  public async search(name = "bouncer") {
    const explorer = cosmiconfig(name, { searchStrategy: "global" });
    const searched = await explorer.search();
    let builder = new ZBouncerConfigBuilder();

    if (searched) {
      builder = builder.assign(searched.config);
    }

    return builder.build();
  }
}

import { firstDefined, type ZDeepPartial } from "@zthun/helpful-fn";
import { isUndefined, merge, omitBy } from "lodash-es";

import {
  type IZBouncerConfigSecurity,
  ZBouncerConfigSecurityBuilder,
} from "./config-security.mjs";

/**
 * The protocol accepted by a proxy listener.
 */
export enum ZBouncerConfigServerType {
  /**
   * A plain HTTP listener.
   */
  Http = "http",
  /**
   * An HTTPS listener with TLS credentials.
   */
  Https = "https",
}

/**
 * How the CLI configures a listener to handle incoming traffic.
 */
export enum ZBouncerConfigServerHandle {
  /**
   * Forward requests and upgrades to configured upstreams. This is the default.
   */
  Forward = "forward",
  /**
   * Redirect requests to HTTPS and upgrades to WSS.
   */
  Redirect = "redirect",
}

/**
 * Maps exact Host header values to request paths and upstream base URLs.
 *
 * The forwarding handler checks the requested path and then its parents up
 * to `/`. A null mapping returns 404. An undefined mapping continues the lookup.
 */
export type ZBouncerDomainMap = Record<
  string,
  Record<string, string | null | undefined>
>;

/**
 * Settings for a single proxy listener.
 */
export interface IZBouncerConfigServer {
  /**
   * The type of server.
   *
   * The default value is {@link ZBouncerConfigServerType.Http}.
   */
  type: ZBouncerConfigServerType;

  /**
   * How the CLI handles traffic. Defaults to forwarding.
   */
  handle?: ZBouncerConfigServerHandle;

  /**
   * The listening port. Omit it for the protocol default of 80 or 443.
   * Use 0 to let the operating system pick a port.
   */
  port?: number;

  /**
   * The certificate subject used by the CLI for HTTPS.
   */
  security?: IZBouncerConfigSecurity;

  /**
   * The routes used by the forwarding handler. Defaults to an empty map.
   */
  domains: ZBouncerDomainMap;
}

/**
 * Builds settings for one proxy listener, defaulting to HTTP with no routes.
 */
export class ZBouncerConfigServerBuilder {
  private _config: IZBouncerConfigServer = {
    type: ZBouncerConfigServerType.Http,
    domains: {},
  };

  /**
   * Sets the server type.
   *
   * Use {@link ZBouncerConfigServerBuilder.http} or
   * {@link ZBouncerConfigServerBuilder.https} to select a specific protocol.
   *
   * @param type -
   *        The server type.
   *
   * @returns
   *        This object.
   */
  public type(type: ZBouncerConfigServerType) {
    this._config.type = type;

    return this;
  }

  /**
   * Sets the type to {@link ZBouncerConfigServerType.Http}.
   *
   * @returns
   *        This object.
   */
  public http = this.type.bind(this, ZBouncerConfigServerType.Http);

  /**
   * Sets the type to {@link ZBouncerConfigServerType.Https}.
   *
   * @returns
   *        This object.
   */
  public https = this.type.bind(this, ZBouncerConfigServerType.Https);

  /**
   * Sets how the server handles traffic.
   *
   * @param type -
   *        The instruction hint for how the server handles traffic.
   *
   * @returns
   *        This object.
   */
  public handle(type: ZBouncerConfigServerHandle | undefined) {
    this._config.handle = type;

    return this;
  }

  /**
   * Sets or removes the port.
   *
   * @param port -
   *        The listening port, or `undefined` to use the protocol default.
   *
   * @returns
   *        This object.
   */
  public port(port: number | undefined) {
    this._config.port = port;

    return this;
  }

  /**
   * Merges certificate subject fields with the current settings or defaults.
   *
   * @param security -
   *        The subject fields to override. Omit the value to skip the merge.
   *
   * @returns
   *        This object.
   */
  public security(security: Partial<IZBouncerConfigSecurity> | undefined) {
    if (security == null) {
      return this;
    }

    const fallback = new ZBouncerConfigSecurityBuilder().build();
    const start = firstDefined(fallback, this._config.security);

    this._config.security = new ZBouncerConfigSecurityBuilder()
      .copy(start)
      .assign(security)
      .build();

    return this;
  }

  /**
   * Sets a route for a host and path.
   *
   * @param host -
   *        The exact Host header value, including any port.
   *
   * @param from -
   *        The incoming path to match, starting with `/`.
   *
   * @param to -
   *        The upstream base URL, or null to return a 404 when this route matches.
   * @returns
   *        This builder.
   */
  public path(host: string, from: string, to: string | null) {
    this._config.domains[host] = firstDefined({}, this._config.domains[host]);
    this._config.domains[host][from] = to;

    return this;
  }

  /**
   * Merges a domain map into the existing domain map.
   *
   * @param domains -
   *        The domains to merge.
   *
   * @returns
   *        This object.
   */
  public domains(domains: ZBouncerDomainMap | undefined) {
    this._config.domains = merge(this._config.domains, domains);

    return this;
  }

  /**
   * Replaces the current listener settings with a deep copy.
   *
   * @param other -
   *        The complete listener settings to copy.
   * @returns
   *        This builder.
   */
  public copy(other: IZBouncerConfigServer) {
    this._config = structuredClone(other);

    return this;
  }

  /**
   * Applies partial listener settings, merging routes and certificate fields.
   *
   * @param other -
   *        The settings to merge.
   * @returns
   *        This builder.
   */
  public assign(other: ZDeepPartial<IZBouncerConfigServer>) {
    return this.type(firstDefined(this._config.type, other.type))
      .port(firstDefined(this._config.port, other.port))
      .handle(firstDefined(this._config.handle, other.handle))
      .security(other.security)
      .domains(other.domains as ZBouncerDomainMap);
  }

  /**
   * Returns a deep copy of the settings with undefined top-level fields omitted.
   */
  public build(): IZBouncerConfigServer {
    const clone = structuredClone(this._config);

    return omitBy(clone, isUndefined) as IZBouncerConfigServer;
  }
}

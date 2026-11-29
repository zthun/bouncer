/**
 * Subject fields for a self-signed HTTPS certificate.
 */
export interface IZBouncerConfigSecurity {
  /** The organization name in the certificate subject. */
  organization: string;
  /** The two-letter country code in the certificate subject. */
  country: string;
  /** The state or province in the certificate subject. */
  state: string;
  /** The city or locality in the certificate subject. */
  city: string;
  /** The domain name used as the certificate's common name. */
  domain: string;
}

/**
 * Builds certificate subject settings with defaults for local development.
 */
export class ZBouncerConfigSecurityBuilder {
  private _security: IZBouncerConfigSecurity;

  /**
   * Initializes a new instance of this object.
   *
   * The default subject is Developer Proxy Org in Irvine, California, US,
   * with `localhost` as its common name.
   */
  public constructor() {
    this._security = {
      organization: "Developer Proxy Org",
      country: "US",
      state: "California",
      city: "Irvine",
      domain: "localhost",
    };
  }

  /**
   * Sets the organization name.
   *
   * @param val -
   *        The organization name in the certificate subject.
   * @returns
   *        This builder.
   */
  public organization(val: string) {
    this._security.organization = val;

    return this;
  }

  /**
   * Sets the country code.
   *
   * @param val -
   *        The two-letter country code in the certificate subject.
   * @returns
   *        This builder.
   */
  public country(val: string) {
    this._security.country = val;

    return this;
  }

  /**
   * Replaces the current settings with a copy.
   *
   * @param other -
   *        The complete set of subject fields to copy.
   * @returns
   *        This builder.
   */
  public copy(other: IZBouncerConfigSecurity) {
    this._security = structuredClone(other);

    return this;
  }

  /**
   * Merges subject fields into the current settings.
   *
   * @param other -
   *        The fields to override.
   * @returns
   *        This builder.
   */
  public assign(other: Partial<IZBouncerConfigSecurity>) {
    this._security = { ...this._security, ...other };

    return this;
  }

  /** Returns an independent copy of the certificate subject settings. */
  public build() {
    return structuredClone(this._security);
  }
}

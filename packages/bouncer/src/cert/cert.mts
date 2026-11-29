/**
 * PEM-encoded TLS credentials accepted by the HTTPS server factory.
 */
export interface IZBouncerCert {
  /** The private key in PEM format. */
  key?: Buffer;
  /** The certificate or certificate chain in PEM format. */
  cert?: Buffer;
}

/**
 * Collects the key and certificate for a TLS server.
 */
export class ZBouncerCertBuilder {
  private readonly _cert: IZBouncerCert = {};

  /**
   * Sets the private key.
   *
   * @param val -
   *        The PEM-encoded key.
   * @returns
   *        This builder.
   */
  public key(val: Buffer) {
    this._cert.key = val;

    return this;
  }

  /**
   * Sets the certificate or certificate chain.
   *
   * @param val -
   *        The PEM-encoded certificate data.
   * @returns
   *        This builder.
   */
  public cert(val: Buffer) {
    this._cert.cert = val;

    return this;
  }

  /**
   * Returns a snapshot of the configured credentials.
   *
   * The returned object shares the key and certificate buffers with the builder.
   */
  public build() {
    return { ...this._cert };
  }
}

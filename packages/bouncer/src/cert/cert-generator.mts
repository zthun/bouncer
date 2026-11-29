import { type IZBouncerCert } from "./cert.mjs";

/**
 * Supplies TLS credentials when an HTTPS server starts.
 */
export interface IZBouncerCertGenerator {
  /**
   * Obtains the credentials for an HTTPS server.
   *
   * @returns
   *        A promise that resolves to the TLS credentials.
   * @throws
   *        The promise rejects if the credentials cannot be obtained.
   */
  generate(): Promise<IZBouncerCert>;
}

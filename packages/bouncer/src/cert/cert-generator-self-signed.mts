import { spawnSync } from "node:child_process";
import { readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { ZStreamFolder } from "@zthun/crumbtrail-fs";
import { createGuid, firstDefined } from "@zthun/helpful-fn";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";

import { ZBouncerConfigSecurityBuilder } from "../config/config-security.mjs";
import { type IZBouncerCert, ZBouncerCertBuilder } from "./cert.mjs";
import type { IZBouncerCertGenerator } from "./cert-generator.mjs";

/**
 * Uses the `openssl` executable on PATH to create a self-signed TLS certificate
 * and a 2048-bit RSA key. Each certificate is valid for one day.
 */
export class ZBouncerCertGeneratorSelfSigned implements IZBouncerCertGenerator {
  private _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param _security -
   *        The certificate subject fields. Pass `undefined` to use the
   *        defaults from {@link ZBouncerConfigSecurityBuilder}.
   * @param logger -
   *        The logger for certificate generation messages.
   */
  public constructor(
    private readonly _security = new ZBouncerConfigSecurityBuilder().build(),
    logger: IZLogger,
  ) {
    this._logger = new ZLoggerContext("ZBouncerCertGeneratorOpenSsl", logger);
  }

  /**
   * Generates a new key and certificate in a temporary directory and removes
   * the directory after reading both files.
   *
   * @returns
   *        A promise that resolves to the PEM-encoded key and certificate.
   * @throws
   *        The promise rejects if OpenSSL fails or temporary file operations fail.
   */
  public async generate(): Promise<IZBouncerCert> {
    const { country, state, city, organization, domain } = this._security;

    const dir = resolve(tmpdir(), "zthunworks/bouncer/cert", createGuid());
    const stream = new ZStreamFolder();

    let msg = `Creating a temporary certificate at ${dir}`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());
    await stream.write(dir);

    const keyPath = join(dir, "key.pem");
    const certPath = join(dir, "cert.pem");
    const subject = `/C=${country}/ST=${state}/L=${city}/O=${organization}/CN=${domain}`;

    const args = [
      "req",
      "-x509",
      "-newkey",
      "rsa:2048",
      "-nodes",
      "-keyout",
      keyPath,
      "-out",
      certPath,
      "-days",
      "1",
      "-subj",
      subject,
    ];

    const { status, stderr, error } = spawnSync("openssl", args);

    if (status !== 0) {
      const fallback = new Error(stderr.toString());
      const _error = firstDefined(fallback, error);
      msg = `Failed to create certificates: ${_error.message}`;
      this._logger.log(new ZLogEntryBuilder().error().message(msg).build());
      throw _error;
    }

    const key = await readFile(keyPath);
    const cert = await readFile(certPath);

    await rm(dir, { recursive: true, force: true });

    return new ZBouncerCertBuilder().key(key).cert(cert).build();
  }
}

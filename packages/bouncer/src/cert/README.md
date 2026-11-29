# Certificates

Supply TLS credentials to the HTTPS server factory. Use the self-signed
generator for local development, or implement the generator interface to load
your own PEM-encoded key and certificate.

## Exports

| Export                                                                | Kind      | Description                                                                |
| --------------------------------------------------------------------- | --------- | -------------------------------------------------------------------------- |
| [`IZBouncerCert`](./cert.mts)                                         | Interface | The PEM-encoded private key and certificate accepted by the HTTPS factory. |
| [`ZBouncerCertBuilder`](./cert.mts)                                   | Class     | Collects the key and certificate buffers.                                  |
| [`IZBouncerCertGenerator`](./cert-generator.mts)                      | Interface | Supplies credentials asynchronously when an HTTPS listener starts.         |
| [`ZBouncerCertGeneratorSelfSigned`](./cert-generator-self-signed.mts) | Class     | Uses OpenSSL to generate a self-signed certificate valid for one day.      |

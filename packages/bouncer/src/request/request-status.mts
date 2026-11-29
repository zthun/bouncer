/** Status code for an accepted upgrade. */
export const Switch = 101;
/** Reason phrase for an accepted upgrade. */
export const SwitchMsg = "Switching Protocols";
/** Fallback status code for a successful upstream response. */
export const Success = 200;
/** Fallback reason phrase for an upstream response. */
export const SuccessMsg = "Success";
/** Status code for a permanent redirect. */
export const Redirect = 308;
/** Reason phrase for a permanent redirect. */
export const RedirectMsg = "Permanent Redirect";
/** Status code for a missing or blocked route. */
export const NotFound = 404;
/** Reason phrase for a missing or blocked route. */
export const NotFoundMsg = "Not Found";
/** Default status code for upstream errors. */
export const BadGateway = 502;
/** Reason phrase for an upstream connection failure during upgrade. */
export const BadGatewayMsg = "Bad Gateway";
/** Protocol version written in raw upgrade responses. */
export const Http = "HTTP/1.1";
/** Line ending for raw HTTP status and header lines. */
export const Eol = "\r\n";
/** Blank line that terminates raw HTTP headers. */
export const Eos = `${Eol}${Eol}`;

/**
 * Maps recognized upstream error codes to HTTP status codes. Other errors
 * use {@link BadGateway}.
 */
export const CodeToHttpError: Record<string, number> = {
  // Aborted - 499 isn't standard, but it's the most widely accepted
  // one we have for this case - see docs for NGINX
  AbortError: 499,
  ERR_REQUEST_ABORTED: 499,
  // Timeout - 504 - Sometimes you'll see odd errors with this one.
  ETIMEDOUT: 504,
  ESOCKETTIMEDOUT: 504,
  UND_ERR_CONNECT_TIMEOUT: 504,
  UND_ERR_HEADERS_TIMEOUT: 504,
  UND_ERR_BODY_TIMEOUT: 504,
  // Out of Resources - 503 Service Unavailable
  EMFILE: 503,
  ENFILE: 503,
  ENOMEM: 503,
  EAGAIN: 503,
};

/** Request methods whose bodies the forwarding handler skips. */
export const NoBodyVerbs = ["GET", "HEAD"];

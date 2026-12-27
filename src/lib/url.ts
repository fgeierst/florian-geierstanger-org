/** The server redirects page URLs without a trailing slash, so link to the final URL. */
export function withTrailingSlash(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

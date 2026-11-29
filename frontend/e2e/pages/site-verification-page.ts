import type { APIRequestContext } from "@playwright/test";

/** Retrieves the public document used to verify site ownership. */
export const siteVerificationPage = (request: APIRequestContext) => {
  const home = () => request.get("/");
  return { home };
};

export type SiteVerificationPage = ReturnType<typeof siteVerificationPage>;

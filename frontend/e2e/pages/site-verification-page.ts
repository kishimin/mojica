import type { APIRequestContext, APIResponse } from "@playwright/test";

/** Retrieves the public document used to verify site ownership. */
export const siteVerificationPage = (request: APIRequestContext) => {
  const home = () => request.get("/");
  const adsenseAccount = async (response: APIResponse) => {
    const html = await response.text();
    return html.match(/<meta\b(?=[^>]*\bname=["']google-adsense-account["'])(?=[^>]*\bcontent=["']([^"']*)["'])[^>]*>/i)?.[1];
  };
  return { home, adsenseAccount };
};

export type SiteVerificationPage = ReturnType<typeof siteVerificationPage>;

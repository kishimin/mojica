import { expect, test } from "../fixtures/test.ts";

test("serves the AdSense account verification tag on the home page", async ({ siteVerificationPage }) => {
  const response = await siteVerificationPage.home();
  expect(response.ok()).toBe(true);
  expect(await response.text()).toMatch(
    /<meta\s+name=["']google-adsense-account["']\s+content=["']ca-pub-8746223957326560["']\s*\/?\s*>/,
  );
});

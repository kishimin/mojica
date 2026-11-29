import { expect, test } from "../fixtures/test.ts";

test("serves the AdSense account verification tag on the home page", async ({ siteVerificationPage }) => {
  const response = await siteVerificationPage.home();
  expect(response.ok()).toBe(true);
  expect(await siteVerificationPage.adsenseAccount(response)).toBe("ca-pub-8746223957326560");
});

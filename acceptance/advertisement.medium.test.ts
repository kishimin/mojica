import { expect, test } from "../frontend/e2e/fixtures/test.ts";
import { imageGenerationSelectors } from "../frontend/e2e/selectors/image-generation-selectors.ts";

const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAASSURBVChTY2CgJfiPLjAKiAYAPG0BAOp2pS8AAAAASUVORK5CYII=",
  "base64",
);
const adScript = /https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/;
const adDomains = /https:\/\/(.*\.)?(googlesyndication\.com|googleadservices\.com)\//;

for (const locale of ["ja", "en"] as const) {
  test.describe(locale, () => {
    test.use({ appLocale: locale });

    test.beforeEach(async ({ page }) => {
      await page.route(adDomains, (route) => route.abort());
      await page.route("**/images", (route) => route.fulfill({
        status: 200,
        contentType: "image/png",
        headers: { "access-control-allow-origin": "*" },
        body: png,
      }));
    });

    test("labels the advertisement below the generation and download flow", async ({ page, imageGenerationPage }) => {
      await imageGenerationPage.navigate();
      await imageGenerationPage.fillText("KA");
      await imageGenerationPage.fillForegroundCharacter("A");
      await imageGenerationPage.fillBackgroundCharacter("B");
      await imageGenerationPage.generate();

      const adLabel = page.getByText(locale === "ja" ? "広告" : "Advertisement", { exact: true });
      await expect(adLabel).toBeVisible();
      const ad = await adLabel.boundingBox();
      const download = await page.getByRole("button", { name: imageGenerationSelectors.downloadButton[locale] }).boundingBox();
      expect(ad).not.toBeNull();
      expect(download).not.toBeNull();
      expect(ad!.y).toBeGreaterThan(download!.y + download!.height);
    });

    test("explains advertising in the privacy policy", async ({ page, imageGenerationPage }) => {
      await imageGenerationPage.navigate();
      await page.goto("/privacy");
      await expect(page.getByText(/Google AdSense/i)).toBeVisible();
    });

    test("generates and downloads when the advertisement script is blocked", async ({ page, imageGenerationPage }) => {
      const blockedRequest = page.waitForRequest(adScript);
      await imageGenerationPage.navigate();
      await blockedRequest;
      await imageGenerationPage.fillText("KA");
      await imageGenerationPage.fillForegroundCharacter("A");
      await imageGenerationPage.fillBackgroundCharacter("B");
      await imageGenerationPage.generate();
      const download = await imageGenerationPage.download();
      expect(download.suggestedFilename()).toMatch(/\.png$/);
    });

    test("keeps the form and preview in place when the advertisement loads", async ({ page, imageGenerationPage }) => {
      let releaseAd: (() => void) | undefined;
      const adReleased = new Promise<void>((resolve) => { releaseAd = resolve; });
      await page.route(adScript, async (route) => {
        await adReleased;
        await route.fulfill({
          contentType: "application/javascript",
          body: `(() => {
            const slot = document.querySelector('ins.adsbygoogle');
            if (slot) {
              const creative = document.createElement('div');
              creative.textContent = 'Test advertisement';
              creative.style.height = '150px';
              slot.appendChild(creative);
            }
          })();`,
        });
      });
      const adRequested = page.waitForRequest(adScript);
      await page.goto("/", { waitUntil: "domcontentloaded" });
      await adRequested;
      await imageGenerationPage.fillText("KA");
      await imageGenerationPage.fillForegroundCharacter("A");
      await imageGenerationPage.fillBackgroundCharacter("B");
      await imageGenerationPage.generate();

      const form = imageGenerationPage.textInput();
      const preview = page.getByRole("img", { name: imageGenerationSelectors.preview[locale] });
      const position = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left + window.scrollX, y: rect.top + window.scrollY };
      };
      const beforeForm = await form.evaluate(position);
      const beforePreview = await preview.evaluate(position);
      releaseAd?.();
      await expect(page.getByText("Test advertisement", { exact: true })).toBeVisible();
      expect(await form.evaluate(position)).toEqual(beforeForm);
      expect(await preview.evaluate(position)).toEqual(beforePreview);
    });
  });
}

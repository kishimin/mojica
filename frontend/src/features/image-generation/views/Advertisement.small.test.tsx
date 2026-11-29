import { screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import ImageGenerationScreen from "./ImageGenerationScreen";
import { setupWithProviders } from "@/tests/test-utils";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("advertising", () => {
  test("does not request advertising when configuration is missing", () => {
    vi.stubEnv("VITE_ADSENSE_CLIENT_ID", "");
    vi.stubEnv("VITE_ADSENSE_SLOT_ID", "");
    setupWithProviders(<ImageGenerationScreen />, "en");
    expect(screen.getByText("Advertisement")).toBeVisible();
    // eslint-disable-next-line testing-library/no-node-access -- AdSense scripts have no accessible role.
    expect(document.querySelector('script[src*="adsbygoogle.js"]')).toBeNull();
  });

  test("loads the configured advertising slot", async () => {
    vi.stubEnv("VITE_ADSENSE_CLIENT_ID", "ca-pub-0000000000000000");
    vi.stubEnv("VITE_ADSENSE_SLOT_ID", "0000000000");
    setupWithProviders(<ImageGenerationScreen />, "en");
    // eslint-disable-next-line testing-library/no-node-access -- AdSense slots have no accessible role.
    expect(document.querySelector('ins[data-ad-slot="0000000000"]')).not.toBeNull();
    await waitFor(() => {
      // eslint-disable-next-line testing-library/no-node-access -- AdSense scripts have no accessible role.
      expect(document.querySelector('script[src*="adsbygoogle.js"]')).not.toBeNull();
    });
  });
});

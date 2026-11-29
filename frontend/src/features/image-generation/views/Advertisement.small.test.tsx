import { screen } from "@testing-library/react";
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
    expect(document.querySelector('script[src*="adsbygoogle.js"]')).toBeNull();
  });

  test("loads the configured advertising slot", () => {
    vi.stubEnv("VITE_ADSENSE_CLIENT_ID", "ca-pub-0000000000000000");
    vi.stubEnv("VITE_ADSENSE_SLOT_ID", "0000000000");
    setupWithProviders(<ImageGenerationScreen />, "en");
    expect(document.querySelector('ins[data-ad-slot="0000000000"]')).not.toBeNull();
    expect(document.querySelector('script[src*="adsbygoogle.js"]')).not.toBeNull();
  });
});

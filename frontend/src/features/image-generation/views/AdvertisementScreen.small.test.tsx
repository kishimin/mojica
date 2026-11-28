import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ImageGenerationScreen from "./ImageGenerationScreen";
import { setupWithProviders } from "@/tests/test-utils";

describe("広告表示", () => {
  test("日本語の画面で広告領域を示す", () => {
    setupWithProviders(<ImageGenerationScreen />, "ja");

    expect(screen.getByText("広告", { exact: true })).toBeVisible();
  });

  test("英語の画面で広告領域を示す", () => {
    setupWithProviders(<ImageGenerationScreen />, "en");

    expect(screen.getByText("Advertisement", { exact: true })).toBeVisible();
  });

  test("画像モードでも広告領域を示す", async () => {
    const { user } = setupWithProviders(<ImageGenerationScreen />, "ja");

    await user.click(screen.getByRole("radio", { name: "画像を文字で描く" }));

    expect(screen.getByText("広告", { exact: true })).toBeVisible();
  });
});

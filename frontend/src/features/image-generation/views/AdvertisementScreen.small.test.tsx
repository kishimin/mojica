import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import ImageGenerationScreen from "./ImageGenerationScreen";
import { setupWithProviders } from "@/tests/test-utils";

describe("広告表示", () => {
  test("日本語の画面で広告領域を示す", () => {
    setupWithProviders(<ImageGenerationScreen />, "ja");

    expect(screen.getByText("広告", { exact: true })).toBeVisible();
  });

  test.todo("英語の画面で広告領域を示す");
  test.todo("広告が利用できなくても画像生成を妨げない");
});

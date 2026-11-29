import { screen } from "@testing-library/react";
import { expect, test } from "vitest";
import ImageGenerationScreen from "./ImageGenerationScreen";
import { setupWithProviders } from "@/tests/test-utils";
import "@/styles/globals.css";

test("作成方法を切り替えてもプレビューの空状態の見た目が変わらない", async () => {
  const { user } = setupWithProviders(<ImageGenerationScreen />, "ja");
  const appearance = () => {
    const style = window.getComputedStyle(screen.getByText("生成するとここに表示されます"));
    return { minHeight: style.minHeight, borderStyle: style.borderTopStyle, background: style.backgroundColor };
  };
  const textAppearance = appearance();
  await user.click(screen.getByRole("radio", { name: "画像を文字で描く" }));
  expect(appearance()).toEqual(textAppearance);
});

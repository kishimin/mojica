import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AppProviders } from "@/app/providers/AppProviders";
import { createAppRouter } from "@/lib/router";
import { setup } from "@/tests/test-utils";

describe("advertising privacy information", () => {
  test.each([
    ["ja", /Google AdSense.*利用する場合/, /サイト.*Cookie/i, /パーソナライズ広告の設定/],
    ["en", /if.*Google AdSense/i, /sites.*cookies|cookies.*sites/i, /personalized ad settings/i],
  ])("%sで広告と設定方法について説明する", async (locale, plannedAdvertising, cookieUse, settingsLabel) => {
    localStorage.setItem("locale", locale);
    const history = createMemoryHistory({ initialEntries: ["/privacy"] });
    setup(<AppProviders><RouterProvider router={createAppRouter({ history })} /></AppProviders>);

    expect(await screen.findByText(plannedAdvertising)).toBeVisible();
    expect(screen.getByText(cookieUse)).toBeVisible();
    expect(screen.getByRole("link", { name: settingsLabel })).toHaveAttribute("href", "https://myadcenter.google.com/");
  });
});

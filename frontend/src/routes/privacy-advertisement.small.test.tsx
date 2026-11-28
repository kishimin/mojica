import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AppProviders } from "@/app/providers/AppProviders";
import { createAppRouter } from "@/lib/router";
import { setup } from "@/tests/test-utils";

describe("advertising privacy information", () => {
  test.each([
    ["ja", /Google AdSense.*予定/, /広告.*Cookie/i],
    ["en", /plan.*Google AdSense/i, /advertis.*cookies/i],
  ])("%sで広告サービスの導入予定とCookieの利用を説明する", async (locale, plannedAdvertising, cookieUse) => {
    localStorage.setItem("locale", locale);
    const history = createMemoryHistory({ initialEntries: ["/privacy"] });
    setup(<AppProviders><RouterProvider router={createAppRouter({ history })} /></AppProviders>);

    expect(await screen.findByText(plannedAdvertising)).toBeVisible();
    expect(screen.getByText(cookieUse)).toBeVisible();
  });
});

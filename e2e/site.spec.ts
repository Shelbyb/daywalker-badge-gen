import { expect, test } from "@playwright/test";

test.describe("public site", () => {
  test("loads the homepage and exposes the primary journeys", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Badgesmith/);
    await expect(page.getByRole("heading", { name: /README badges with real character/i })).toBeVisible();
    await expect(page.getByRole("link", { name: "Make a badge" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Browse the catalogue" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Install the GitHub App/i })).toHaveAttribute("href", "https://github.com/apps/badgesmith");
    await expect(page.getByRole("heading", { name: "Frequently asked questions" })).toBeVisible();
  });

  test("navigates through the editor and catalogue", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Make a badge" }).click();
    await expect(page).toHaveURL(/\/editor$/);
    await expect(page.getByRole("heading", { name: "Editor" })).toBeVisible();

    await page.getByRole("link", { name: "Catalogue" }).click();
    await expect(page).toHaveURL(/\/catalogue$/);
    await expect(page.getByRole("heading", { name: "Catalogue" })).toBeVisible();
    await expect(page.getByPlaceholder(/Search e\.g\. react/i)).toBeVisible();
  });

  test("searches the catalogue", async ({ page }) => {
    await page.goto("/catalogue");
    await page.getByPlaceholder(/Search e\.g\. react/i).fill("react");
    await page.getByRole("button", { name: "Search" }).click();

    await expect(page).toHaveURL(/q=react/);
    await expect(page.getByText(/tools matching “react”/i)).toBeVisible();
    await expect(page.locator("main img").first()).toBeVisible();
  });

  test("renders a static badge as SVG", async ({ request }) => {
    const response = await request.get("/b/pill/build/passing.svg?c=,2ea44f&i=github");

    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("image/svg+xml");
    await expect(response.text()).resolves.toContain("<svg");
  });
});

test.describe("health and error handling", () => {
  test("returns a liveness response", async ({ request }) => {
    const response = await request.get("/healthz");

    expect(response.status()).toBe(200);
    expect(await response.text()).toBe("ok");
  });

  test("returns the health check response format", async ({ request }) => {
    const response = await request.get("/api/health");
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/health+json");
    expect(body).toMatchObject({ status: "pass", links: { self: "/api/health" } });
  });

  test("returns a not-found page for an unknown route", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(page.locator("body")).toContainText(/could not be found/i);
  });
});

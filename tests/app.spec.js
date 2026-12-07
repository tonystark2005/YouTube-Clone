const { test, expect } = require("@playwright/test");

test("shows the search input on the homepage", async ({ page }) => {
  await page.goto("./");

  await expect(page.getByLabel("Search...")).toBeVisible();
});

test("can edit sections and navigate back home", async ({ page }) => {
  await page.goto("./ui");

  await expect(page.getByRole("heading", { name: "Add Section" })).toBeVisible();
  await page.getByRole("textbox", { name: "Name" }).fill("Introduction");
  await page.getByRole("textbox", { name: "Time" }).fill("00:30");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByText("Introduction", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Save" }).click();

  await expect(page.getByLabel("Search...")).toBeVisible();
  expect(await page.evaluate(() => window.history.state.usr.sections)).toContainEqual({
    title: "Introduction",
    time: "00:30",
  });
});

test("searches for videos and displays the selected video", async ({ page }) => {
  const snippet = {
    title: "Test video",
    channelTitle: "Test channel",
    description: "00:00 Introduction",
    thumbnails: {
      medium: {
        url: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      },
    },
  };
  await page.route("https://www.googleapis.com/youtube/v3/search?*", async route => {
    expect(new URL(route.request().url()).searchParams.get("q")).toBe("React");
    await route.fulfill({
      json: { items: [{ id: { videoId: "test-video" }, snippet }] },
    });
  });
  await page.route("https://www.googleapis.com/youtube/v3/videos?*", route =>
    route.fulfill({ json: { items: [{ id: "test-video", snippet }] } })
  );

  await page.goto("./");
  await page.getByLabel("Search...").fill("React");
  await page.getByLabel("Search...").press("Enter");

  await expect(page.getByRole("heading", { name: "Test video - Test channel" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Introduction" })).toBeVisible();
});

import { expect, test } from "@playwright/test";

test.describe("Move settings", () => {
  test("reorder with buttons, remove moves and restore defaults", async ({
    page,
  }) => {
    await page.goto("/settings");
    const firstMove = page.getByLabel("Move 1", { exact: true });
    const removeButtons = page.getByRole("button", { name: "Remove" });
    const save = page.getByRole("button", { name: "Save moves" });

    await expect(removeButtons.first()).toBeDisabled();

    await page.getByRole("button", { name: "Down" }).first().click();

    await expect(firstMove).toHaveValue("Paper");
    await expect(save).toBeEnabled();

    await page.getByRole("button", { name: "Up" }).nth(1).click();

    await expect(firstMove).toHaveValue("Rock");
    await expect(save).toBeDisabled();

    await page.getByText("Add move").click();
    await page.getByText("Add move").click();
    await removeButtons.first().click();

    await expect(save).toBeDisabled();

    await removeButtons.first().click();

    await expect(save).toBeEnabled();
    await expect(removeButtons.first()).toBeDisabled();

    await page.getByRole("button", { name: "Reset" }).click();

    await expect(firstMove).toHaveValue("Rock");
    await expect(save).toBeDisabled();
    await expect(page.getByRole("alert")).toHaveCount(0);

    await page.getByRole("link", { name: "← To Game" }).click();

    await expect(page.getByRole("button", { name: "Rock" })).toBeEnabled();
  });

  test("open settings directly, reload and confirm saved changes", async ({
    page,
  }) => {
    const response = await page.goto("/settings");

    expect(response?.ok()).toBe(true);

    const heading = page.getByRole("heading", { name: "Move settings" });

    await expect(heading).toBeVisible();

    const reload = await page.reload();

    expect(reload?.ok()).toBe(true);
    await expect(heading).toBeVisible();

    const first = page.getByLabel("Move 1", { exact: true });
    const save = page.getByRole("button", { name: "Save moves" });

    await expect(save).toBeDisabled();
    await expect(page.getByRole("alert")).toHaveCount(0);

    await first.fill("  Rock  ");

    await expect(save).toBeDisabled();

    await first.fill("  Fire  ");

    await expect(save).toBeEnabled();

    await save.click();

    await expect(save).toBeDisabled();
    await expect(first).toHaveValue("Fire");
    await expect(page.getByRole("status")).toHaveText("Moves saved");

    await first.fill("Ice");

    await expect(save).toBeEnabled();

    await first.fill("Fire");

    await expect(save).toBeDisabled();
    await expect(page.getByRole("status")).toHaveCount(0);

    await page.getByRole("link", { name: "← To Game" }).click();

    await expect(page.getByRole("button", { name: "Fire" })).toBeVisible();
  });

  test("show a temporary save confirmation on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 680 });
    await page.goto("/settings");

    await page.getByLabel("Move 1").fill("Fire");
    await page.getByRole("button", { name: "Save moves" }).click();

    const toast = page.getByRole("status");

    await expect(toast).toHaveText("Moves saved");
    await expect(toast).toBeInViewport({ ratio: 1 });
    await expect(toast).toHaveCount(0);
  });
});

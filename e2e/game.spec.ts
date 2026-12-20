import { createHmac } from "node:crypto";

import { expect, test } from "@playwright/test";

test.describe("Game rounds", () => {
  test("commit, reveal, verify and replay", async ({ page }) => {
    await page.goto("/");
    const hash = page.getByTestId("hash");

    await expect(hash).toHaveText(/^[a-f0-9]{64}$/);

    const before = await hash.innerText();
    await expect(page.getByText(/^Key/)).toHaveCount(0);

    await page.getByRole("button", { name: "Rock" }).click();

    const key = await page.locator("p code").innerText();
    const computerMove = await page.getByTestId("cpu").innerText();

    expect(createHmac("sha256", key).update(computerMove).digest("hex")).toBe(
      before,
    );
    await expect(page.locator("h1")).toHaveText(
      computerMove === "Rock"
        ? "Draw"
        : computerMove === "Paper"
          ? "You lose"
          : "You win!",
    );

    await page.getByText("Verify HMAC").click();

    await expect(page.getByText(/Verified/)).toBeVisible();

    await page.getByText("Play again").click();

    await expect(hash).toHaveText(/^[a-f0-9]{64}$/);
    await expect(hash).not.toHaveText(before);
  });

  test("edit, drag, save and play a custom move", async ({ page }) => {
    await page.goto("/");

    await page.getByText("Settings").click();
    const save = page.getByText("Save moves");

    await page.getByText("Add move").click();

    await expect(save).toBeDisabled();

    await page.getByText("Add move").click();

    const fourthMove = page.getByLabel("Move 4");
    const fifthMove = page.getByLabel("Move 5");
    await expect(fourthMove).toHaveValue(/\S/);
    await expect(fifthMove).toHaveValue(/\S/);
    const generatedName = await fourthMove.inputValue();
    await fifthMove.fill("Blue Moon");
    await expect(save).toBeEnabled();

    await page.getByLabel("Move 1").fill("Paper");

    await expect(save).toBeDisabled();

    await page.getByLabel("Move 1").fill("Night Sky");
    await page
      .locator("[draggable=true]")
      .first()
      .dragTo(page.locator("[draggable=true]").nth(1));

    await expect(page.getByLabel("Move 2")).toHaveValue("Night Sky");

    await save.click();
    await page.getByRole("link", { name: "← To Game" }).click();

    await expect(
      page.getByRole("group", { name: "Choose Your Move" }).getByRole("button"),
    ).toHaveCount(5);
    await expect(
      page.getByRole("button", { name: generatedName, exact: true }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Night Sky" }).click();

    await expect(page.getByTestId("user")).toHaveText("Night Sky");
  });

  test("block play if the round cannot generate secure random values", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(crypto, "getRandomValues", {
        value() {
          throw new DOMException("Random values unavailable");
        },
      });
    });

    await page.goto("/");

    await expect(page.getByRole("alert")).toHaveText(
      "Open via HTTPS or localhost.",
    );
    await expect(page.getByTestId("hash")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Rock" })).toHaveCount(0);
  });
});

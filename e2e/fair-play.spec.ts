import { createHmac } from "node:crypto";

import { expect, test } from "@playwright/test";

import ru from "../public/locales/ru/translation.json" with { type: "json" };
import uz from "../public/locales/uz/translation.json" with { type: "json" };

test.describe("HMAC verification and clipboard access", () => {
  test("verify the original HMAC using copied values after changing languages", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");
    const clipboard = () => page.evaluate(() => navigator.clipboard.readText());
    const hash = await page.getByTestId("hash").innerText();

    await page.getByText("How to verify independently").click();

    await expect(page.locator("details code")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Copy key" })).toHaveCount(0);

    await page.getByRole("button", { name: "Copy HMAC" }).click();

    await expect(page.getByText("HMAC copied")).toBeVisible();
    expect(await clipboard()).toBe(hash);

    await page.getByRole("button", { name: "Rock" }).click();
    await page.getByRole("button", { name: "RU", exact: true }).click();

    const guide = page.getByText(ru.fairPlay.howToVerify);

    await expect(guide).toBeVisible();

    if (!(await page.locator("details code").isVisible())) await guide.click();

    const originalName = await page.locator("details code").innerText();

    expect(["Rock", "Paper", "Scissors"]).toContain(originalName);

    await page.getByRole("button", { name: ru.fairPlay.copyKey }).click();

    await expect(page.getByText(ru.fairPlay.keyCopied)).toBeVisible();

    const key = await clipboard();

    expect(key).toBe(await page.locator("p code").innerText());
    expect(createHmac("sha256", key).update(originalName).digest("hex")).toBe(
      hash,
    );

    await page.getByRole("button", { name: "UZ", exact: true }).click();

    await expect(page.getByText(uz.fairPlay.howToVerify)).toBeVisible();
    await expect(page.locator("details code")).toHaveText(originalName);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);

    await page.getByText(uz.again).click();

    await expect(page.getByTestId("hash")).not.toHaveText(hash);
    await expect(page.locator("details code")).toHaveCount(0);
  });

  test("keep the hash available when clipboard access is denied", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: () =>
            Promise.reject(new DOMException("Denied", "NotAllowedError")),
        },
      });
    });

    await page.goto("/");

    await page.getByRole("button", { name: "Copy HMAC" }).click();

    await expect(page.getByText(/Clipboard unavailable/)).toBeVisible();
    await expect(page.getByTestId("hash")).toHaveText(/^[a-f0-9]{64}$/);

    await page.getByRole("button", { name: "Paper" }).click();
    await page.getByText("Verify HMAC").click();

    await expect(page.getByText(/Verified/)).toBeVisible();
  });
});

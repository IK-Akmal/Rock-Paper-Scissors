import { expect, test } from "@playwright/test";

import en from "../public/locales/en/translation.json" with { type: "json" };
import ru from "../public/locales/ru/translation.json" with { type: "json" };
import uz from "../public/locales/uz/translation.json" with { type: "json" };

test.describe("Language switching and move names", () => {
  test("translated choices and stable commitment", async ({ page }) => {
    await page.goto("/");
    const lang = (name: string) =>
      page.getByRole("button", { name, exact: true });

    await lang("RU").click();

    await expect(page.getByTestId("cpu")).toHaveCount(0);

    await page.getByRole("button", { name: ru.Rock }).click();

    await expect(page.getByTestId("user")).toHaveText(ru.Rock);

    const names = [ru.Rock, ru.Paper, ru.Scissors];
    const index = names.indexOf(await page.getByTestId("cpu").innerText());

    expect(index).toBeGreaterThanOrEqual(0);

    const hash = await page.getByTestId("hash").innerText();

    await lang("UZ").click();

    await expect(page.getByTestId("cpu")).toHaveText(
      [uz.Rock, uz.Paper, uz.Scissors][index],
    );
    await expect(page.getByTestId("hash")).toHaveText(hash);

    await page.getByText(uz.verify).click();

    await expect(page.getByText(uz.verified)).toBeVisible();

    await page.reload();
    await page.getByText(uz.appHeader.settings).click();
    await page.getByLabel(`${uz.move} 1`).fill("Osiris");

    await lang("RU").click();
    await page.getByText(ru.save).click();
    await page.getByRole("link", { name: ru.appHeader.toGame }).click();

    await expect(page.getByRole("button", { name: "Osiris" })).toBeVisible();
  });

  test("generated names stay unchanged when switching languages", async ({
    page,
  }) => {
    await page.goto("/settings");
    await page.getByRole("button", { name: en.add }).click();
    const generated = await page.getByLabel(`${en.move} 4`).inputValue();

    await page.getByRole("button", { name: "RU" }).click();
    await expect(page.getByLabel(`${ru.move} 1`)).toHaveValue(ru.Rock);
    await expect(page.getByLabel(`${ru.move} 4`)).toHaveValue(generated);
  });

  test("mobile language buttons", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 680 });
    await page.goto("/");

    for (const name of ["RU", "UZ", "EN"]) {
      const button = page.getByRole("button", { name, exact: true });

      await expect(button).toBeInViewport({ ratio: 1 });

      await button.click();

      await expect(button).toHaveAttribute("aria-pressed", "true");

      for (const hover of [true, false]) {
        if (hover) await button.hover();
        else await page.mouse.move(0, 0);

        await expect(button).toHaveCSS("color", "rgb(18, 19, 42)");
        await expect(button).toHaveCSS("background-color", "rgb(34, 211, 238)");
      }
    }

    await expect(page.getByRole("heading")).toHaveText("Choose Your Move");
  });

  test("custom names take priority over translations", async ({ page }) => {
    await page.goto("/settings");

    await page.getByLabel(`${en.move} 2`).fill(ru.Rock);
    await page.getByRole("button", { name: "RU" }).click();

    await expect(page.getByLabel(`${ru.move} 1`)).toHaveValue(en.Rock);
    await expect(page.getByLabel(`${ru.move} 2`)).toHaveValue(ru.Rock);
    await expect(page.getByLabel(`${ru.move} 3`)).toHaveValue(ru.Scissors);
  });
});

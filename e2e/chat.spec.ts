import { expect, test } from "@playwright/test";

import en from "../public/locales/en/translation.json" with { type: "json" };
import ru from "../public/locales/ru/translation.json" with { type: "json" };
import uz from "../public/locales/uz/translation.json" with { type: "json" };

test.describe("Game assistant", () => {
  test("uses saved move names and keeps chat history across pages", async ({
    page,
  }) => {
    const requests: unknown[] = [];
    await page.route("**/api/chat", async (route) => {
      requests.push(route.request().postDataJSON());
      await route.fulfill({ json: { answer: "Paper beats Osiris." } });
    });
    await page.goto("/settings");
    await page.getByLabel(`${en.move} 1`).fill("Osiris");
    await page.getByRole("button", { name: en.save }).click();

    await page.getByRole("button", { name: en.chat.open }).click();
    const dialog = page.getByRole("dialog");
    const question = "What beats Osiris?";
    await dialog.getByRole("button", { name: question }).click();

    await expect(dialog.getByText("Paper beats Osiris.")).toBeVisible();
    expect(requests).toEqual([
      { question, moves: ["Osiris", "Paper", "Scissors"] },
    ]);

    await page.keyboard.press("Escape");
    await page.getByRole("link", { name: en.appHeader.toGame }).click();
    await page.getByRole("button", { name: en.chat.open }).click();

    await expect(dialog.getByText("Paper beats Osiris.")).toBeVisible();
    await dialog.getByRole("button", { name: en.chat.close }).click();
    await expect(dialog).not.toBeVisible();
  });

  test("blocks blank and duplicate submissions and retries after an error", async ({
    page,
  }) => {
    let count = 0;
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route("**/api/chat", async (route) => {
      count++;
      if (count === 1) {
        await pending;
        await route.fulfill({ status: 502, json: { error: "Unavailable" } });
      } else
        await route.fulfill({
          json: { answer: "Each move is equally likely." },
        });
    });
    await page.goto("/");
    await page.getByRole("button", { name: en.chat.open }).click();
    const dialog = page.getByRole("dialog");
    const input = dialog.getByRole("textbox");
    const send = dialog.getByRole("button", { name: en.chat.send });

    await input.fill("  ");
    await expect(send).toBeDisabled();

    await input.fill("Best strategy?");
    await input.press("Enter");
    await expect(dialog.getByRole("status")).toHaveText(en.chat.thinking);

    await input.fill("Next question");
    await expect(send).toBeDisabled();
    release();
    await expect(dialog.getByRole("alert")).toContainText(en.chat.error);

    await dialog.getByRole("button", { name: en.chat.retry }).click();

    await expect(
      dialog.getByText("Each move is equally likely."),
    ).toBeVisible();
    await expect(dialog.getByText("Best strategy?")).toHaveCount(1);
    await expect(input).toHaveValue("Next question");
    expect(count).toBe(2);
  });

  test("uses translated names and fits the mobile viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.route("**/api/chat", (route) =>
      route.fulfill({ status: 429, json: {} }),
    );
    await page.goto("/");
    await page.getByRole("button", { name: "RU", exact: true }).click();
    await page.getByRole("button", { name: ru.chat.open }).click();
    const dialog = page.getByRole("dialog");
    const sent = page.waitForRequest("**/api/chat");

    await dialog.getByRole("button", { name: ru.chat.strategy }).click();

    expect((await sent).postDataJSON()).toEqual({
      question: ru.chat.strategy,
      moves: [ru.Rock, ru.Paper, ru.Scissors],
    });
    await expect(dialog.getByRole("alert")).toContainText(ru.chat.busy);

    await dialog.getByRole("button", { name: ru.chat.close }).click();
    await page.getByRole("button", { name: "UZ", exact: true }).click();
    await page.getByRole("button", { name: uz.chat.open }).click();

    await expect(dialog).toHaveAccessibleName(uz.chat.title);
    await expect(dialog.getByRole("alert")).toContainText(uz.chat.busy);
    await expect(dialog.getByRole("textbox")).toBeInViewport({ ratio: 1 });
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  });

  test("shows the latest reply when the chat is reopened", async ({ page }) => {
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    await page.route("**/api/chat", async (route) => {
      await pending;
      await route.fulfill({ json: { answer: "A long reply. ".repeat(300) } });
    });
    await page.goto("/");
    const open = page.getByRole("button", { name: en.chat.open });
    await open.click();
    const dialog = page.getByRole("dialog");

    await dialog.getByRole("button", { name: en.chat.strategy }).click();
    await expect(dialog.getByRole("status")).toBeVisible();
    await page.keyboard.press("Escape");
    release();
    await expect(page.locator("dialog")).toContainText("A long reply.");
    await open.click();

    const log = dialog.getByRole("log");
    await expect
      .poll(() =>
        log.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight),
      )
      .toBeLessThan(2);
  });

  test("refreshes suggestions and move names after the first open", async ({
    page,
  }) => {
    await page.route("**/api/chat", (route) =>
      route.fulfill({ json: { answer: ru.Paper } }),
    );
    await page.goto("/settings");
    const dialog = page.getByRole("dialog");
    const suggestion = (name: string) =>
      dialog.getByRole("button", { name, exact: true });

    await page.getByRole("button", { name: en.chat.open }).click();

    await expect(
      suggestion(en.chat.beats.replace("{{move}}", en.Rock)),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await page.getByLabel(`${en.move} 1`, { exact: true }).fill("Osiris");
    await page.getByRole("button", { name: en.save }).click();
    await page.getByRole("button", { name: "RU", exact: true }).click();
    await page.getByRole("button", { name: ru.chat.open }).click();

    const question = ru.chat.beats.replace("{{move}}", "Osiris");
    const request = page.waitForRequest("**/api/chat");

    await suggestion(question).click();

    expect((await request).postDataJSON()).toEqual({
      question,
      moves: ["Osiris", ru.Paper, ru.Scissors],
    });
    await expect(dialog.getByText(ru.Paper, { exact: true })).toBeVisible();
    await expect(suggestion(question)).toHaveCount(0);
  });
});

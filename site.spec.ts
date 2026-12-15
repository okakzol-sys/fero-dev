import { test, expect, type Page } from "@playwright/test";
import { site, whatsapp, ids, price, packages } from "../lib/config";
import { services } from "../lib/services";
import { hints, questions, localAnswer } from "../lib/faq";
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  await expect(page.locator(".clock")).toHaveText(/\d\d:\d\d/);
});
test.afterEach(() => expect(errors).toEqual([]));
async function lang(page: Page, name: string) {
  await page.locator(".lang>button").click();
  await page.getByText(name, { exact: true }).click();
}
test("metadata, navigation and language", async ({ page, request }) => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg"]) {
    const r = await request.get(path);
    expect(r.status()).toBe(200);
  }
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  for (const a of await page.locator('a[href^="#"]').all()) {
    const href = await a.getAttribute("href");
    expect(await page.locator(href!).count()).toBe(1);
  }
  for (const a of (await page.locator("nav a").all()).slice(0, 7)) {
    await a.click();
    await expect(page).toHaveURL(new RegExp((await a.getAttribute("href"))! + "$"));
  }
  await page.locator(".switch").click();
  await lang(page, "Кыргызча");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ky");
  await expect(page.locator("html")).toHaveClass("code");
  await lang(page, "English");
  await page.getByText("Calculate cost").click();
  await expect(page).toHaveURL(/#cost$/);
  await lang(page, "Русский");
  await page.locator(".switch").click();
  await page.setViewportSize({ width: 320, height: 780 });
  await page.locator(".burger").click();
  await page.locator('nav a[href="#services"]').click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page).toHaveURL(/#services$/);
});
test("service prices, features, assistant and FAQ", async ({ page }) => {
  expect(Object.values(site.prices)).toEqual([
    25000,
    54000,
    81000,
    null,
    54000,
    null,
    225000,
    null,
    5000,
  ]);
  expect(site.smartMonthly).toBe(8910);
  for (const l of ["ru", "ky", "en"] as const) {
    for (const hint of hints(l)) expect(localAnswer(hint, l)).toBeTruthy();
    for (const [q, a] of questions(l)) expect(localAnswer(q, l)).toBe(a);
  }
  for (const [i, id] of ids.entries()) {
    const service = page.locator(".service").nth(i);
    await expect(service).toContainText(price(id, "ru"));
    await service.click();
    const dialog = page.locator("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("li")).toHaveCount(services("ru")[id].features.length);
    if (i === 0) {
      await page.keyboard.press("Escape");
      await service.click();
    }
    await dialog.locator("a").click();
    await expect(page.locator("select")).toHaveValue(id);
    await expect(page).toHaveURL(/#contacts$/);
  }
  for (const [i, [q, a]] of questions("ru").entries()) {
    const faq = page.locator(".faq button").nth(i);
    await faq.click();
    await expect(page.locator(".expanded")).toHaveText(a);
    await faq.click();
  }
  for (const query of [...hints("ru"), "Сколько стоит поддержка?", "Какой сегодня день?"]) {
    await page.locator("#question").fill(query);
    await page.locator(".question button").click();
    await expect(page.locator(".answer p")).toContainText(
      localAnswer(query, "ru") || "нет точного ответа",
    );
    await expect(page.locator(".answer a")).toHaveAttribute("href", whatsapp(query));
    await page.locator(".answer .close").click();
  }
});
test("calculator uses only package rates and sends complete text", async ({ page }) => {
  const next = page.locator(".calc-nav .primary");
  const options = page.locator(".options button");
  for (const [i, id] of packages.entries()) {
    await options.nth(i).click();
    await expect(page.locator(".estimate")).toHaveText(
      site.prices[id] === null ? "Рассчитывается индивидуально" : price(id, "ru"),
    );
    await next.click();
    await expect(options).toHaveCount(13);
    if (i === 0) {
      for (const option of await options.all()) await option.click();
    } else if (id === "app") await options.nth(5).click();
    else await options.nth(11).click();
    if (["app", "smart"].includes(id))
      await expect(page.locator(".summary")).not.toContainText("индивидуально");
    await next.click();
    await options.nth(i % 4).click();
    await next.click();
    await options.nth(i % 3).click();
    await next.click();
    const url = new URL((await page.locator(".summary a").getAttribute("href"))!);
    const msg = url.searchParams.get("text")!;
    expect(url.hostname).toBe("wa.me");
    expect(msg).toContain(services("ru")[id].name);
    expect(msg).toContain(site.prices[id] === null ? "Рассчитывается индивидуально" : price(id, "ru"));
    if (id === "smart") expect(msg).toContain(price(id, "ru", true));
    for (const label of ["Функции", "Материалы", "Запуск"]) expect(msg).toContain(label);
    if (i === 0) {
      await options.first().click();
      await next.click();
      await page.locator(".calc-nav .textlink").click();
      await options.nth(1).click();
      for (let n = 0; n < 4; n++) await next.click();
    }
    await page.getByText("Начать заново").click();
  }
});
test("booking, stock, cart, CRM and sales are connected", async ({ page }) => {
  const tab = async (i: number) => page.locator(".tabs button").nth(i).click();
  await tab(0);
  await page.locator(".add").first().click();
  await page.locator(".counter button").last().click();
  await page.locator(".counter button").first().click();
  await page.locator(".add").nth(1).click();
  await expect(page.locator(".cart")).toContainText("13 390");
  await page.locator(".cart .btn").click();
  await page.locator(".success button").click();
  await expect(page.locator(".orders .row").first()).toContainText("Sonic Air Pro × 1, Pulse Mini × 1");
  await tab(3);
  await expect(page.locator("progress").first()).toHaveAttribute("value", "7");
  await tab(4);
  await expect(page.locator(".demo-in h3")).toContainText("33 980");
  await expect(page.locator(".recharts-area-curve")).toBeVisible();
  await tab(1);
  await page.getByText("10:00", { exact: true }).click();
  await page.locator(".booking .btn").click();
  await expect(page.getByText("10:00", { exact: true })).toBeDisabled();
  await tab(2);
  await expect(page.locator(".orders .row").first()).toContainText("10:00");
  await page.locator(".demo-footer button").click();
  await tab(3);
  await expect(page.locator("progress").first()).toHaveAttribute("value", "8");
});
test("contact validation and WhatsApp draft without sending", async ({ page }) => {
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.draft = String(url);
      return null;
    };
  });
  const send = page.locator("#contacts form button");
  await send.click();
  await expect(page.locator("[aria-invalid=true]")).toHaveCount(6);
  await page.locator("[name=name]").fill("Тест");
  await page.locator("[name=phone]").fill("123456789");
  await page.locator("[name=sector]").fill("Тестовая сфера");
  await page.locator("select").selectOption("landing");
  await page.locator("textarea").fill("Тест & вопрос?");
  await send.click();
  await expect(page.locator("body")).not.toHaveAttribute("data-draft", /.+/);
  await page.locator("[name=consent]").check();
  await send.click();
  const url = new URL((await page.locator("body").getAttribute("data-draft"))!);
  const text = url.searchParams.get("text")!;
  for (const value of ["Тест", "+996 123456789", "Тестовая сфера", "Лендинг", "Тест & вопрос?"])
    expect(text).toContain(value);
});
test("layout across breakpoints and languages", async ({ page }) => {
  for (const language of ["Русский", "Кыргызча", "English"]) {
    await lang(page, language);
    for (const code of [false, true]) {
      if (code) await page.locator(".switch").click();
      for (const width of [320, 360, 390, 430, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 });
        const result = await page.evaluate(() => {
          const errors: string[] = [];
          if (document.documentElement.scrollWidth > innerWidth) errors.push("document");
          document
            .querySelectorAll(
              "h1,h2,h3,.options button,.service,.head,.btn,.devices .phone,.devices .monitor,.benefits,.assistant,.question,.faq button,.tabs button,.catalogue article,.summary,.cart,footer,.flow,.timeline",
            )
            .forEach((el) => {
              const r = el.getBoundingClientRect();
              if (
                r.width &&
                (r.left < -1 ||
                  r.right > innerWidth + 1 ||
                  (!el.matches(".monitor,.phone") && el.scrollWidth > el.clientWidth + 3))
              )
                errors.push(
                  el.tagName +
                    "." +
                    el.className +
                    ":" +
                    [r.left, r.right, el.scrollWidth - el.clientWidth].join("/"),
                );
            });
          // Measure actual text boxes. Tilted devices have intentionally floating badges.
          if (innerWidth > 930) {
            const range = document.createRange();
            range.selectNodeContents(document.querySelector("h1")!);
            const monitor = document.querySelector(".monitor")!.getBoundingClientRect();
            const phone = document.querySelector(".phone")!.getBoundingClientRect();
            for (const line of range.getClientRects()) {
              if (line.width > 0 && (line.left < monitor.right || line.right > phone.left))
                errors.push("heading hits a mockup");
            }
          }
          return errors;
        });
        expect.soft(result, language + " " + width + " " + code).toEqual([]);
      }
      if (code) await page.locator(".switch").click();
    }
  }
});
test("mobile demo, localized pricing, code and keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.locator(".switch").click();
  const check = async () =>
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  for (const [locale, language] of [
    ["ky", "Кыргызча"],
    ["en", "English"],
    ["ru", "Русский"],
  ] as const) {
    await lang(page, language);
    await page.locator(".options button").nth(3).click();
    for (let n = 0; n < 4; n++) {
      if (n === 1) {
        await page.locator(".options button").last().click();
        await page.locator(".options button").nth(11).click();
      }
      await check();
      await page.locator(".calc-nav .primary").click();
    }
    const msg = new URL((await page.locator(".summary a").getAttribute("href"))!).searchParams.get(
      "text",
    )!;
    expect(msg).toContain(price("smart", locale, true));
    await check();
    await page.locator(".calc-nav button").last().click();
    await page.locator(".service.smart").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("dialog")).toBeVisible();
    await expect(page.locator("dialog")).toContainText(price("smart", locale, true));
    await page.locator("dialog .close").click();
    await page.locator("#smart .textlink").click();
    await expect(page.locator(".booking")).toBeVisible();
    await check();
    await page.locator(".tabs button").first().click();
    for (const add of await page.locator(".add").all()) await add.click();
    await check();
    await page.locator(".cart .btn").click();
    await page.locator(".success button").click();
    await check();
    await page.locator(".tabs button").nth(3).click();
    await check();
    await page.locator(".tabs button").nth(4).click();
    await expect(page.locator(".recharts-area-curve")).toBeVisible();
    await check();
    await page.locator(".demo-footer button").click();
    await page.locator(".actions .secondary").focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#demo$/);
  }
});

test("legal pages and footer links", async ({ page }) => {
  for (const [path, title] of [["privacy", "Политика конфиденциальности"], ["cookies", "Использование cookies"], ["terms", "Условия использования"]]) {
    await page.goto("/");
    await page.locator(`footer a[href="/${path}"]`).click();
    await expect(page.locator("h1")).toHaveText(title);
  }
});

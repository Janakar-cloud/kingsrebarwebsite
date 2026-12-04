import { expect, test } from "@playwright/test";

const innerPages = ["/about", "/services", "/applications", "/careers", "/contact"];

type HeroType = {
  font: string;
  size: string;
  weight: string;
  left: number;
};

async function heroType(page: import("@playwright/test").Page): Promise<{ h1: HeroType; lead: HeroType; eyebrow: HeroType }> {
  return page.evaluate(() => {
    const read = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error(`missing ${selector}`);
      const style = getComputedStyle(element);
      return {
        font: style.fontFamily,
        size: style.fontSize,
        weight: style.fontWeight,
        left: Math.round(element.getBoundingClientRect().left),
      };
    };
    return {
      h1: read("h1"),
      lead: read("main section .lead"),
      eyebrow: read("main section .eyebrow"),
    };
  });
}

test.describe("shared page styling", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("inner pages use the same hero type and left edge", async ({ page }) => {
    const measured = [];
    for (const path of innerPages) {
      await page.goto(path);
      measured.push(await heroType(page));
    }

    const [first, ...rest] = measured;
    for (const item of rest) {
      expect(item.h1).toEqual(first.h1);
      expect(item.lead).toEqual(first.lead);
      expect(item.eyebrow).toEqual(first.eyebrow);
    }
  });

  test("hero copy, breadcrumb, and page index share one left edge", async ({ page }) => {
    await page.goto("/services");
    const edges = await page.evaluate(() => {
      const left = (selector: string) => Math.round(document.querySelector(selector)!.getBoundingClientRect().left);
      return {
        title: left("h1"),
        lead: left("main section .lead"),
        index: left("main section .eyebrow"),
        crumb: left("main nav a"),
      };
    });
    expect(edges.lead).toBe(edges.title);
    expect(edges.index).toBe(edges.title);
    expect(edges.crumb).toBe(edges.title);
  });
});

test.describe("about page", () => {
  test("the team slider moves to the next and previous member", async ({ page }) => {
    await page.goto("/about");
    const current = () => page.locator("[aria-label^='Go to slide'][aria-current='true']");
    const count = await page.locator("[aria-label^='Go to slide']").count();
    const start = Number((await current().getAttribute("aria-label"))?.replace(/\D/g, ""));
    const next = start === count ? 1 : start + 1;

    await page.getByRole("button", { name: "Next team member" }).click();
    await expect(current()).toHaveAttribute("aria-label", `Go to slide ${next}`);
    await page.waitForTimeout(800);
    await expect(current()).toHaveAttribute("aria-label", `Go to slide ${next}`);

    await page.getByRole("button", { name: "Previous team member" }).click();
    await expect(current()).toHaveAttribute("aria-label", `Go to slide ${start}`);
  });
});

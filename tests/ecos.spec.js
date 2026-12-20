import {test, expect} from "@playwright/test";

test("ouvir as dez faixas pelo QR e abrir o epílogo",async({page})=>{
  await page.goto("/ecos");
  const buttons=page.locator(".ecos-keys button");
  await expect(buttons).toHaveCount(10);
  for(const button of await buttons.all()){
    const response=page.waitForResponse(r=>r.url().includes("/audio/aventuras/"));
    await button.click();
    expect((await response).ok()).toBe(true);
    await expect(button).toHaveAttribute("aria-pressed","true");
    await expect(page.locator(".ecos summary")).toBeVisible();
  }
  await page.getByText("Terminei a aventura").click();
  await expect(page.locator('.ecos aside a[href="/aventuras"]')).toBeVisible();
  expect(await page.locator(".ecos").evaluate(el=>el.scrollWidth<=innerWidth)).toBe(true);
});

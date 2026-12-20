import {test, expect} from "@playwright/test";

test("abrir a estante e acessar as duas edições", async ({page})=>{
  await page.goto("/");
  await page.locator('.top-nav a[href="/aventuras"]').click();
  await expect(page.locator(".adventures h2")).toContainText("Mercado");
  for(const path of ["/aventuras/ecos-leitura.pdf","/aventuras/ecos-a4.pdf"]){
    await expect(page.locator('a[href="'+path+'"]')).toBeVisible();
    const response=await page.request.get(path);
    expect((await response.body()).toString("ascii",0,5)).toBe("%PDF-");
  }
  await page.locator('.adventures a[href="/ecos"]').click();
  await expect(page.locator(".ecos-keys button")).toHaveCount(10);
  await page.locator('.ecos section > a[href="/aventuras"]').first().click();
  await page.locator(".ad-play").click();
  await expect(page.locator(".mercado h1")).toContainText("Mercado");
  await page.locator('.top-nav a[href="/aventuras"]').click();
  await expect(page.locator(".adventures")).toBeVisible();
  expect(await page.locator(".adventures").evaluate(el=>el.scrollWidth<=innerWidth)).toBeTruthy();
});

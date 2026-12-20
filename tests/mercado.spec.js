import { test, expect } from "@playwright/test";
import { scenes } from "../src/data/mercado.js";

test("explorar todos os painéis e ouvir as pistas", async ({page})=>{
  const routes = new Map([[1,[]]]);
  for(const [id,path] of routes){
    const [,word,,...options]=scenes[id-1];
    expect(options.length).toBe(word?3:0);
    options.forEach(([,next],i)=>{
      if(!routes.has(next)) routes.set(next,[...path,i]);
    });
  }
  expect(routes.size).toBe(20);
  await page.goto("/mercado");
  for(const [id,path] of routes){
    if(id!==1) await page.reload();
    for(const i of path) await page.locator(".m-actions button").nth(i).click();
    const [title,word]=scenes[id-1];
    await expect(page.locator("article h2")).toHaveText(title);
    if(word){
      await page.locator(".m-sound").click();
      await expect(page.locator("summary")).toHaveText(word);
      await page.locator(".mercado header button").click();
      await expect(page.locator("dialog")).toContainText(word);
      await page.keyboard.press("Escape");
    }else{
      await page.locator(".m-actions button").click();
      await expect(page.locator("article h2")).toHaveText(scenes[0][0]);
    }
    expect(await page.locator(".m-frame").evaluate(el=>el.scrollWidth<=innerWidth)).toBeTruthy();
  }
});

test("entrar no livro-jogo pelo Conversante", async ({page})=>{
  await page.goto("/");
  await page.locator(".mercado-preview").click();
  await expect(page.locator(".mercado h1")).toContainText("Mercado");
});

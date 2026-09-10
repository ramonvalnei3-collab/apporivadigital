import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("content calendar separates pending and published items without changing post data", async () => {
  const calendar = await read("public/content-calendar.js");

  assert.match(calendar, /publicationGroup: 'active'/);
  assert.match(calendar, />A publicar</);
  assert.match(calendar, />Itens publicados</);
  assert.match(calendar, /function isPublishedContent\(post\) \{[\s\S]*post\.status === 'Publicado'/);
  assert.match(calendar, /publicationGroup === 'published' \? isPublishedContent\(post\) : !isPublishedContent\(post\)/);
  assert.match(calendar, /function changeContentPublicationGroup\(group\)[\s\S]*contentState\.filters\.status = ''[\s\S]*loadContentPosts\(\)/);
  assert.match(calendar, /var visiblePosts = visibleContentPosts\(\)/);
  assert.match(calendar, /var sorted = visibleContentPosts\(\)\.sort/);
  assert.match(calendar, /publicationGroup === 'published' \? -1 : 1/);
});

test("publication tabs are responsive and the mobile cache receives a fresh asset", async () => {
  const html = await read("public/oriva-plataforma.html");

  assert.match(html, /\.content-publication-tabs\{display:flex/);
  assert.match(html, /@media\(max-width:760px\)[\s\S]*\.content-publication-tabs\{display:grid;grid-template-columns:1fr 1fr/);
  assert.match(html, /content-calendar\.js\?v=20260910-1/);
});

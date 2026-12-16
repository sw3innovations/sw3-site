// Gera dist/en/index.html a partir do build em PT. O nginx de produção serve
// arquivos estáticos (try_files $uri $uri/), então /en precisa existir em disco.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

var html = readFileSync("dist/index.html", "utf8");

var TITLE_PT = "SW3 Innovations — Produtos e sistemas com IA";
var TITLE_EN = "SW3 Innovations — AI products and custom systems";
var DESC_PT = "A SW3 Innovations faz o Navvier, um CRM de vendas no WhatsApp com IA, e constrói sistemas sob medida para empresas, do esboço à operação.";
var DESC_EN = "SW3 Innovations makes Navvier, a WhatsApp sales CRM with AI, and builds custom systems for companies, from first sketch to daily operation.";
var OG_PT = "Navvier, o CRM de vendas no WhatsApp com IA, e sistemas sob medida para empresas.";
var OG_EN = "Navvier, the WhatsApp sales CRM with AI, and custom systems for companies.";

var en = html
  .replace('<html lang="pt-BR"', '<html lang="en"')
  .split(TITLE_PT).join(TITLE_EN)
  .split(DESC_PT).join(DESC_EN)
  .split(OG_PT).join(OG_EN)
  .replace('content="pt_BR"', 'content="en_US"')
  .replace('<meta property="og:url" content="https://www.sw3.tec.br/" />', '<meta property="og:url" content="https://www.sw3.tec.br/en" />')
  .replace('<link rel="canonical" href="https://www.sw3.tec.br/" />', '<link rel="canonical" href="https://www.sw3.tec.br/en" />');

// Se um texto mudar só em index.html ou só aqui, a página em inglês sairia com pedaços em português.
[TITLE_EN, DESC_EN, OG_EN, '<html lang="en"', 'content="en_US"', 'href="https://www.sw3.tec.br/en" />\n    <link rel="alternate" hreflang="pt-BR"'].forEach(function (trecho) {
  if (en.indexOf(trecho) === -1) throw new Error("postbuild: index.html mudou; atualize scripts/postbuild.js (faltou: " + trecho + ")");
});

mkdirSync("dist/en", { recursive: true });
writeFileSync("dist/en/index.html", en);
console.log("postbuild: dist/en/index.html gerado");

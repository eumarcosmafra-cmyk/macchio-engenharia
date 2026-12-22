import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import worker from "../_cloudflare/worker.mjs";

const SITE = "https://macchioengenharia.com.br";
const DE = "formulario@site.macchioengenharia.com.br";
const PARA = "contato@macchioengenharia.com.br";
const PAGINA = new URL("../dist/contato/index.html", import.meta.url);
const ASSUNTO = "projetos";

const dados = { nome: "Visitante de teste", telefone: "(47) 99999-0000", email: "visitante@example.com", interesse: ASSUNTO, mensagem: "Primeira linha.\nSegunda linha.", site: "" };
const pedido = (corpo = dados, headers = {}) => new Request(`${SITE}/api/contato/`, { method: "POST", headers: { "Content-Type": "application/json", Origin: SITE, ...headers }, body: JSON.stringify(corpo) });
/** Serviço de e-mail de mentira: guarda o que seria enviado. */
const servico = (falha) => { const enviados = []; return { enviados, EMAIL: { async send(m) { if (falha) throw Object.assign(new Error("recusado"), { code: falha }); enviados.push(m); return { messageId: "teste" }; } } }; };
const status = async (corpo, headers) => { const env = servico(); const r = await worker.fetch(pedido(corpo, headers), env); return [r.status, env.enviados.length]; };

test("envia só para a caixa da empresa, com resposta para quem escreveu", async () => {
  const env = servico();
  const r = await worker.fetch(pedido({ ...dados, to: "outro@example.com", para: "outro@example.com" }), env);
  assert.equal(r.status, 200);
  assert.equal((await r.json()).ok, true);
  const [m] = env.enviados;
  assert.equal(m.to, PARA);
  assert.equal(m.from.email, DE);
  assert.equal(m.replyTo, dados.email);
  assert.match(m.subject, /Visitante de teste$/);
  assert.ok(m.text.includes(dados.mensagem) && m.text.includes("https://wa.me/5547999990000"));
});
test("aceita só nome, telefone e assunto", async () => {
  const env = servico();
  assert.equal((await worker.fetch(pedido({ nome: dados.nome, telefone: "+55 47 99999-0000", interesse: ASSUNTO }), env)).status, 200);
  assert.equal("replyTo" in env.enviados[0], false);
  assert.ok(env.enviados[0].text.includes("https://wa.me/5547999990000"));
});
test("recusa dados inválidos, robôs, outros sites e textos enormes sem enviar nada", async () => {
  for (const mudanca of [{ nome: "" }, { nome: ["x"] }, { nome: "a\r\nBcc: x@example.com" }, { telefone: "" }, { telefone: "9999" }, { email: "errado" }, { interesse: "__proto__" }, { interesse: "" }, { site: "robo" }, { mensagem: "x".repeat(3001) }]) assert.deepEqual(await status({ ...dados, ...mudanca }), [422, 0], JSON.stringify(mudanca).slice(0, 60));
  assert.deepEqual(await status(dados, { Origin: "https://outro.example" }), [403, 0]);
  assert.deepEqual(await status(dados, { "Content-Type": "text/plain" }), [415, 0]);
  assert.deepEqual(await status({ ...dados, extra: "x".repeat(21000) }), [413, 0]);
  assert.deepEqual(await status([]), [400, 0]);
});
test("nunca confirma um envio que falhou", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  const r = await worker.fetch(pedido(), servico("E_RECIPIENT_PLAN_RESTRICTED"));
  assert.equal(r.status, 502);
  assert.equal((await r.json()).ok, false);
  assert.ok(!JSON.stringify(log.mock.calls.map((c) => c.arguments)).includes("Visitante"));
  assert.equal((await worker.fetch(pedido(), {})).status, 503);
  const env = { ...servico(), LIMITE: { limit: async () => ({ success: false }) } };
  assert.equal((await worker.fetch(pedido(), env)).status, 429);
  assert.equal(env.enviados.length, 0);
});
test("funciona sem JavaScript e responde só em /api/contato/", async () => {
  const r = await worker.fetch(new Request(`${SITE}/api/contato/`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(dados) }), servico());
  assert.equal(r.status, 200);
  assert.match(await r.text(), /<h1>Mensagem enviada/);
  assert.equal((await worker.fetch(new Request(`${SITE}/api/contato/`), {})).status, 405);
  assert.equal((await worker.fetch(new Request(`${SITE}/api/outra/`), {})).status, 404);
});
test("todos os assuntos da página publicada são aceitos", { skip: !existsSync(PAGINA) && "rode npm run build antes" }, async () => {
  const html = readFileSync(PAGINA, "utf8");
  const chaves = [...html.matchAll(/<option value="([^"]+)"/g), ...html.matchAll(/name="interesse" value="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(chaves.length >= 3);
  for (const interesse of chaves) assert.deepEqual(await status({ ...dados, interesse }), [200, 1], interesse);
});

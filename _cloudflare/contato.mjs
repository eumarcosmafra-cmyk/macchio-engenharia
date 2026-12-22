// Formulário do site → e-mail da empresa, pelo Cloudflare Email Service.
// O que é próprio do site (marca, caixa de destino, assuntos) fica em worker.mjs.
const MAX_BYTES = 20000;
const LIMITES = { nome: 120, telefone: 32, email: 254, interesse: 40, mensagem: 3000, pagina: 120, site: 200 };
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const CONTROLE = /[\x00-\x1f\x7f]/;
const FALHA = "Não foi possível enviar agora. Seus dados foram mantidos: tente de novo em instantes ou fale pelo WhatsApp.";
const REVISE = "Confira os dados do formulário e tente de novo.";

/** Lê o corpo sem passar do limite; devolve null se for grande demais. */
async function lerCorpo(request) {
  if (Number(request.headers.get("content-length")) > MAX_BYTES) return null;
  const leitor = request.body?.getReader();
  if (!leitor) return "";
  const texto = new TextDecoder();
  let saida = "";
  let total = 0;
  for (;;) {
    const { done, value } = await leitor.read();
    if (done) return saida + texto.decode();
    total += value.byteLength;
    if (total > MAX_BYTES) { await leitor.cancel(); return null; }
    saida += texto.decode(value, { stream: true });
  }
}

export function contato({ marca, de, para, voltar, assuntos }) {
  function responder(request, status, message, ok = false) {
    const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" };
    if (request.headers.get("content-type")?.includes("application/json")) return Response.json({ ok, message }, { status, headers });
    // Envio sem JavaScript: página simples com o resultado verdadeiro.
    const titulo = ok ? "Mensagem enviada" : "Mensagem não enviada";
    const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo} | ${marca}</title><body style="max-width:38rem;margin:12vh auto;padding:24px;font:18px/1.6 system-ui"><h1>${titulo}</h1><p>${message}</p><a href="${voltar}">Voltar ao site</a></body></html>`;
    return new Response(html, { status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } });
  }

  async function receber(request, env) {
    const erro = (status, message) => responder(request, status, message);
    const origem = request.headers.get("origin");
    if (origem && origem !== new URL(request.url).origin) return erro(403, "Use o formulário pelo próprio site.");
    const tipo = request.headers.get("content-type")?.split(";")[0].trim();
    if (!["application/json", "application/x-www-form-urlencoded"].includes(tipo)) return erro(415, REVISE);

    let dados;
    try {
      const corpo = await lerCorpo(request);
      if (corpo === null) return erro(413, "A mensagem é muito longa. Reduza o texto e tente de novo.");
      dados = tipo === "application/json" ? JSON.parse(corpo) : Object.fromEntries(new URLSearchParams(corpo));
    } catch {
      return erro(400, REVISE);
    }
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) return erro(400, REVISE);

    const v = {};
    for (const [campo, max] of Object.entries(LIMITES)) {
      const valor = dados[campo] ?? "";
      if (typeof valor !== "string") return erro(422, REVISE);
      v[campo] = valor.trim();
      if (v[campo].length > max) return erro(422, "Um dos campos passou do tamanho permitido. Reduza o texto e tente de novo.");
      if (campo !== "mensagem" && CONTROLE.test(v[campo])) return erro(422, REVISE);
    }
    if (v.site) return erro(422, REVISE); // campo escondido: só robô preenche
    if (!v.nome) return erro(422, "Informe seu nome.");
    const digitos = v.telefone.replace(/\D/g, "");
    if (digitos.length < 10 || digitos.length > 13) return erro(422, "Informe um telefone com DDD para receber nosso retorno.");
    if (v.email && !EMAIL.test(v.email)) return erro(422, "Confira o e-mail informado.");
    if (!Object.hasOwn(assuntos, v.interesse)) return erro(422, "Escolha o assunto da mensagem.");

    const limite = await env?.LIMITE?.limit({ key: request.headers.get("cf-connecting-ip") || "sem-ip" });
    if (limite && !limite.success) return erro(429, "Recebemos várias mensagens seguidas. Aguarde um minuto e tente de novo.");
    if (!env?.EMAIL) return erro(503, FALHA); // prévias fora da Cloudflare não enviam

    const assunto = assuntos[v.interesse];
    try {
      await env.EMAIL.send({
        from: { email: de, name: `Site ${marca}` },
        to: para,
        ...(v.email && { replyTo: v.email }),
        subject: `Site ${marca} | ${assunto} | ${v.nome}`,
        text: [
          `Nova mensagem pelo site da ${marca}`,
          "",
          `Nome: ${v.nome}`,
          `Telefone: ${v.telefone}`,
          `Responder pelo WhatsApp: https://wa.me/${digitos.length > 11 ? digitos : `55${digitos}`}`,
          `E-mail: ${v.email || "não informado"}`,
          `Assunto: ${assunto}`,
          ...(v.pagina ? [`Página: ${v.pagina}`] : []),
          "",
          v.mensagem || "Sem mensagem.",
        ].join("\n"),
      });
    } catch (e) {
      // Só o código do erro: nunca registrar dados de quem escreveu.
      console.error("[contato] E-mail não enviado:", e?.code || e?.name);
      return erro(502, FALHA);
    }
    return responder(request, 200, "Mensagem enviada. Nossa equipe retorna pelo telefone informado.", true);
  }

  return {
    async fetch(request, env) {
      if (!/^\/api\/contato\/?$/.test(new URL(request.url).pathname)) return new Response("Página não encontrada.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
      if (request.method === "POST") return receber(request, env);
      const resposta = responder(request, 405, "Use o formulário de contato para enviar uma mensagem.");
      resposta.headers.set("Allow", "POST");
      return resposta;
    },
  };
}

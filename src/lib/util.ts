import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Texto para uso em endereço (WhatsApp e mapas). */
export const quote = (text: string) =>
  encodeURIComponent(text).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`).replace(/%2F/g, "/");

/** Endereço do arquivo com a versão (hash do conteúdo), para renovar o cache do navegador a cada alteração. */
export const versioned = (path: string) =>
  `/${path}?v=${createHash("md5").update(readFileSync(join(process.cwd(), "public", path))).digest("hex").slice(0, 10)}`;

/** JSON seguro para dentro de uma tag <script>. */
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

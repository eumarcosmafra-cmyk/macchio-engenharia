// Cria a imagem de compartilhamento (og.jpg, 1200 × 630) dos projetos que ainda não têm. Roda antes de cada build.
import { existsSync, readFileSync } from "node:fs";

const pasta = new URL("../public/assets/img/projetos/", import.meta.url);
const projetos = JSON.parse(readFileSync(new URL("../src/data/projetos.json", import.meta.url), "utf8"));
for (const p of projetos) {
  const alvo = new URL(`${p.slug}/og.jpg`, pasta);
  if (existsSync(alvo)) continue;
  const capa = [1600, 1280, 800].map((w) => new URL(`${p.slug}/${p.renders[0].file}-${w}.webp`, pasta)).find((f) => existsSync(f));
  if (!capa) throw new Error(`Sem imagem de capa para ${p.slug}`);
  const { default: sharp } = await import("sharp");
  await sharp(readFileSync(capa)).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, progressive: true }).toFile(alvo.pathname);
  console.log(`og.jpg criada: ${p.slug}`);
}

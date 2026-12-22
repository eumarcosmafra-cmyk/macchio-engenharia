// Portfólio: lê projetos.json e monta os textos derivados (títulos, legendas, contagens).
import { existsSync } from "node:fs";
import { join } from "node:path";
import data from "./projetos.json";

/** Tipo da imagem de uma obra entregue. Nos demais projetos, todas são perspectivas 3D. */
export type Kind = "pronta" | "etapa" | "3d";
export interface Imagem { file: string; w: number; h: number; kind?: Kind; alt?: string }
export interface Projeto {
  slug: string;
  /** Fim do endereço da página: o mesmo do site original. */
  old_slug: string;
  cat: string;
  title: string;
  name: string;
  type: string;
  city: string | null;
  area: string | null;
  scope: string;
  exec: string | null;
  desc: string[];
  cover_alt: string;
  cover_pos?: string;
  renders: Imagem[];
  plans: Imagem[];
}

export const PROJECTS = data as unknown as Projeto[];
export const bySlug = (slug: string) => {
  const found = PROJECTS.find((p) => p.slug === slug);
  if (!found) throw new Error(`Projeto não encontrado: ${slug}`);
  return found;
};

// Tipo sem nenhum projeto publicado não vira botão de filtro.
export const CATS = [
  { key: "all", label: "Todos" },
  { key: "entregue", label: "Obras entregues" },
  { key: "unifamiliar", label: "Residências" },
  { key: "multifamiliar", label: "Multifamiliares" },
].map((c) => ({ ...c, count: c.key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === c.key).length })).filter((c) => c.count);

export const two = (n: number) => String(n).padStart(2, "0");
export const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const joinE = (parts: string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} e ${parts[parts.length - 1]}` : (parts[0] ?? ""));

/** Endereço da página do projeto, sem o domínio e sem a barra inicial. */
export const purl = (p: Projeto) => `portfolio/${p.old_slug}/`;
export const cityUf = (p: Projeto) => (p.city ? `${p.city}/SC` : null);
export const fullTitle = (p: Projeto) => (p.city ? `${p.title} em ${p.city}` : p.title);
/** Área com espaço que não quebra: o "m²" nunca cai sozinho na linha de baixo. */
export const area = (p: Projeto) => p.area?.replaceAll(" ", "\u00a0") ?? null;
export const metaLine = (p: Projeto) => [p.type, cityUf(p), area(p)].filter(Boolean).join(" · ");
/** Obra entregue: identificada só pelas iniciais do cliente, com fotos reais e, quando existe, a perspectiva 3D. */
export const delivered = (p: Projeto) => p.cat === "entregue";
export const DELIVERED_COUNT = PROJECTS.filter(delivered).length;

export const KIND_LABEL: Record<Kind, string> = { pronta: "Foto da obra pronta", etapa: "Foto da etapa da obra", "3d": "Perspectiva 3D" };
export const kindOf = (p: Projeto, r: Imagem): Kind => {
  if (!delivered(p)) return "3d";
  if (!r.kind) throw new Error(`Falta "kind" na imagem ${r.file} de ${p.slug}`);
  return r.kind;
};

/** Foto de obra é 4:3 e perspectiva 3D é 16:9: o quadro acompanha a imagem, para não cortar a casa nem a marca d'água. */
export const quadro = (p: Projeto) => (delivered(p) ? "is-43" : "is-169");

/** Conta as imagens de uma obra entregue por tipo, para o texto nunca chamar perspectiva 3D de foto. */
export const kinds = (p: Projeto) => {
  const n = (k: Kind) => p.renders.filter((r) => r.kind === k).length;
  return joinE([
    n("pronta") ? plural(n("pronta"), "foto da obra pronta", "fotos da obra pronta") : "",
    n("etapa") ? plural(n("etapa"), "foto das etapas", "fotos das etapas") : "",
    n("3d") ? plural(n("3d"), "perspectiva 3D", "perspectivas 3D") : "",
  ].filter(Boolean));
};
export const scopeLine = (p: Projeto) => {
  if (!delivered(p)) return p.scope + (p.exec ? " · execução prevista pela Macchio" : "");
  const photos = p.renders.filter((r) => r.kind !== "3d").length;
  const r3d = p.renders.length - photos;
  return joinE([photos ? plural(photos, "foto", "fotos") : "", r3d ? plural(r3d, "perspectiva 3D", "perspectivas 3D") : ""].filter(Boolean));
};
export const badge = (p: Projeto) => (delivered(p) && p.renders[0].kind === "pronta" ? "Foto da obra" : "Perspectiva 3D");
export const coverAlt = (p: Projeto) =>
  delivered(p) ? `${KIND_LABEL[kindOf(p, p.renders[0])]}, ${p.title}: ${lower(p.cover_alt)}` : `Perspectiva 3D do projeto ${p.name}: ${lower(p.cover_alt)}`;

/** Projetos do mesmo tipo primeiro, começando em um ponto diferente a cada página. */
export const related = (p: Projeto, n = 3) => {
  const same = PROJECTS.filter((x) => x.cat === p.cat && x.slug !== p.slug);
  const others = PROJECTS.filter((x) => x.cat !== p.cat);
  const i = same.length ? PROJECTS.filter((x) => delivered(x) === delivered(p)).findIndex((x) => x.slug === p.slug) % same.length : 0;
  return [...same.slice(i), ...same.slice(0, i), ...others].slice(0, n);
};

/** Endereços da imagem nas larguras que existem em public/assets/img/projetos/<slug>/. */
export const imgSrc = (slug: string, file: string) => {
  const base = `/assets/img/projetos/${slug}/${file}`;
  const widths = [800, 1280, 1600, 1920, 2400].filter((w) => existsSync(join(process.cwd(), "public", `${base}-${w}.webp`)));
  if (widths[0] !== 800) throw new Error(`Imagem não encontrada: public${base}-800.webp`);
  return { src: `${base}-800.webp`, srcset: widths.map((w) => `${base}-${w}.webp ${w}w`).join(", "), full: `${base}-${widths[widths.length - 1]}.webp` };
};

export const CARD_SIZES = "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw";

import { PROJECTS, purl } from "../data/projetos";
import { PRIVACY, SITE } from "../data/site";

const urls = ["", "sobre/", "servicos/", "portfolio/", ...PROJECTS.map(purl), "contato/", PRIVACY];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
export const GET = () => new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });

// Dados da empresa, serviços, depoimentos, perguntas e mensagens de WhatsApp.
import { quote } from "../lib/util";

export const SITE = "https://macchioengenharia.com.br/";
export const WA_NUMBER = "5547991723557";
export const PHONE_HREF = "tel:+5547991723557";
export const PHONE = "(47) 99172-3557";
export const EMAIL = "contato@macchioengenharia.com.br";
export const ADDRESS = "R. XV de Novembro, 336, sala 01, Centro, Rio do Sul/SC";
export const CEP = "89160-033";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=Rua+XV+de+Novembro%2C+336%2C+Centro%2C+Rio+do+Sul+-+SC%2C+89160-033";
export const INSTAGRAM = "https://www.instagram.com/macchio.eng";
export const FACEBOOK = "https://www.facebook.com/macchio.imobi";
export const CNPJ = "40.033.204/0001-43";
export const CREA = "CREA/SC 177418-0";
export const CRECI = "CRECI 6174-J";
// Medição: preencha com o ID do contêiner (ex.: "GTM-XXXXXXX"). Vazio = nenhum script de medição.
// Os cliques de CTA já vão para o dataLayer (evento "cta_click").
export const GTM_ID: string = "";
export const PRIVACY = "politica-de-privacidade/";

export const wa = (msg: string) => `https://wa.me/${WA_NUMBER}?text=${quote(msg)}`;

// Menu igual ao do site original: Início · Sobre a Empresa · Serviços · Portfólio · Contato · Orçamento
export const NAV = [
  { key: "inicio", href: "/", label: "Início" },
  { key: "sobre", href: "/sobre/", label: "Sobre a empresa" },
  { key: "servicos", href: "/servicos/", label: "Serviços" },
  { key: "portfolio", href: "/portfolio/", label: "Portfólio" },
  { key: "contato", href: "/contato/", label: "Contato" },
];

// Áreas de interesse do formulário e a mensagem que cada uma abre no WhatsApp.
export const INTERESTS = [
  { key: "projetos", label: "Projetos de engenharia", msg: "Olá! Gostaria de entender melhor os serviços de projetos de engenharia e solicitar um orçamento." },
  { key: "obras", label: "Execução ou gerenciamento de obra", msg: "Olá! Gostaria de conversar sobre execução ou gerenciamento de uma obra." },
  { key: "financiamento", label: "Financiamento imobiliário", msg: "Olá! Gostaria de entender melhor o apoio oferecido pela Macchio no processo de financiamento imobiliário." },
  { key: "imoveis", label: "Compra ou venda de imóvel", msg: "Olá! Gostaria de conversar sobre compra ou venda de um imóvel." },
  { key: "regularizacao", label: "Regularização de obra", msg: "Olá! Gostaria de conversar sobre a regularização de uma obra." },
  { key: "outro", label: "Outro assunto", msg: "Olá! Gostaria de conversar com a equipe da Macchio." },
] as const;
export const MSG = Object.fromEntries(INTERESTS.map((i) => [i.key, i.msg])) as Record<(typeof INTERESTS)[number]["key"], string>;

export interface Service {
  key: "projetos" | "obras" | "financiamento" | "imoveis";
  /** Nome curto, nos atalhos da abertura. */
  short: string;
  title: string;
  text: string;
  items: string[];
  cta: string;
  note?: string;
  /** Imagem do serviço: sempre material dos projetos da Macchio, com legenda dizendo o que é. */
  img: { slug: string; file: string };
}
export const SERVICES: Service[] = [
  {
    key: "projetos", short: "Projetos", title: "Projetos de engenharia",
    text: "Projetos para obras residenciais, comerciais e industriais, elaborados conforme as normas e os requisitos exigidos.",
    items: ["Projetos residenciais e comerciais", "Projetos para obras industriais", "Projetos de ampliação", "Regularização de obras"],
    cta: "Solicitar orçamento de projeto", img: { slug: "multifamiliar-01", file: "planta-01" },
  },
  {
    key: "obras", short: "Obras", title: "Execução e gerenciamento de obras",
    text: "Duas modalidades: a execução da obra ou o gerenciamento, em que você deixa a obra por nossa conta.",
    items: ["Execução com mão de obra qualificada e material de primeira linha", "Gerenciamento: a Macchio cuida da obra por você", "Acompanhamento de todas as etapas", "Reuniões periódicas de acompanhamento"],
    cta: "Conversar sobre minha obra", img: { slug: "residencia-p-e-r", file: "01" },
  },
  {
    key: "financiamento", short: "Financiamento", title: "Financiamento imobiliário",
    text: "Orientação e acompanhamento do processo de financiamento imobiliário junto às instituições financeiras.",
    items: ["Orientação sobre as etapas do financiamento", "Acompanhamento do trâmite com a instituição financeira", "Apoio na organização do processo para reduzir a burocracia"],
    cta: "Entender o processo de financiamento", note: "A aprovação do crédito, as condições e os prazos são definidos pela instituição financeira.",
    img: { slug: "residencia-s-e-g", file: "01" },
  },
  {
    key: "imoveis", short: "Compra e venda", title: "Compra e venda de imóveis",
    text: `Intermediação imobiliária (${CRECI}) para quem quer comprar bem ou precisa vender o seu imóvel.`,
    items: ["Intermediação na compra e na venda", "Pesquisa e apresentação de terrenos e imóveis", "Apoio na parte burocrática da negociação"],
    cta: "Conversar sobre um imóvel", img: { slug: "residencia-i-e-o", file: "03" },
  },
];

export const STEPS = [
  { title: "Conversa inicial", text: "Entendemos o que você precisa resolver e o orçamento disponível. Sem compromisso.", tag: "Todos os serviços" },
  { title: "Terreno ou imóvel", text: "Se você ainda não tem, pesquisamos e apresentamos opções de terrenos e imóveis.", tag: "Compra e venda" },
  { title: "Projeto", text: "Projeto arquitetônico e de engenharia, da planta à escolha de cores e pisos, já pensando em ampliações futuras.", tag: "Projetos" },
  { title: "Financiamento", text: "Orientamos e acompanhamos o trâmite junto à instituição financeira.", tag: "Financiamento" },
  { title: "Obra", text: "Execução ou gerenciamento, com reuniões frequentes e acompanhamento das compras dentro do orçamento.", tag: "Execução e gerenciamento" },
  { title: "Entrega e pós-obra", text: "Depois das chaves, a equipe segue disponível para tirar dúvidas.", tag: "Execução e gerenciamento" },
];

export interface Testimonial { name: string; tag: string; photo?: string; quote: string; full?: string[] }
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Adriano Rengel", tag: "Projeto e construção da casa",
    quote: "Desde o início, a Macchio esteve ao nosso lado em cada detalhe: do projeto arquitetônico à escolha de cores e pisos, inclusive, planejando o futuro e expansão da casa. […] As reuniões constantes nos ajudaram a entender cada etapa do processo, trazendo transparência e segurança.",
    full: [
      "Construir nossa casa sempre foi um grande sonho, mas, como muitos dizem, o processo pode ser desafiador e cheio de incertezas. No entanto, com a Macchio e a empreiteira MA3, tudo correu de maneira surpreendentemente tranquila e organizada. Desde o início, a Macchio esteve ao nosso lado em cada detalhe: do projeto arquitetônico à escolha de cores e pisos, inclusive, planejando o futuro e expansão da casa. Eles nos acompanharam até mesmo nas compras, garantindo que tudo se encaixasse perfeitamente dentro do orçamento planejado. Como éramos muito leigos no processo, as reuniões constantes nos ajudaram a entender cada etapa do processo, trazendo transparência e segurança.",
      "Claro, tivemos momentos de ansiedade e dúvidas, mas a equipe sempre esteve pronta para nos orientar e hoje estamos imensamente felizes com nossa casa pronta.",
      "Além disso, mesmo após a entrega, o suporte da equipe continua excelente. Sempre que surge alguma dúvida ou necessidade, eles estão disponíveis para ajudar. Essa qualidade no atendimento faz toda a diferença!",
      "Sem dúvida, recomendamos a Macchio e a MA3 para quem busca um trabalho sério, transparente e de alta qualidade. E se um dia decidirmos construir novamente, já sabemos a quem recorrer. Muito obrigado por tornarem nosso sonho realidade!",
    ],
  },
  {
    name: "Susana Carvalho Eyng", tag: "Venda, projeto e construção", photo: "susana",
    quote: "Para executar esse longo processo que costuma ser bastante complicado e cansativo, escolhi e confiei no trabalho do corretor Djonas, da Macchio, que se mostrou sempre muito atencioso e prestativo, sem medir esforços para rapidamente vender minha antiga casa e projetar e construir com excelência minha atual morada.",
  },
  {
    name: "Neiva Fátima Sacon", tag: "Venda e compra de imóvel", photo: "neiva",
    quote: "A venda da casa e compra do apartamento foi rápida e dentro do prazo previsto. Destaco a agilidade, preocupação e responsabilidade com toda parte burocrática. Minha expectativa e planejamento foram atendidos.",
  },
];

export const FAQ = [
  { q: "A Macchio é imobiliária ou construtora?", a: `As duas. Somos imobiliária (${CRECI}) e empresa de engenharia (${CREA}): elaboramos projetos, executamos ou gerenciamos obras, orientamos o financiamento e intermediamos a compra e venda de imóveis. Você pode contratar um serviço isolado ou o processo completo.` },
  { q: "As imagens do portfólio são fotos de obras prontas?", a: "Depende da imagem, e cada uma traz a identificação. As obras entregues têm fotos reais da casa pronta e das etapas, quando disponíveis. Os demais projetos aparecem em perspectivas 3D (renderizações). Quando a execução também é prevista pela Macchio, isso está indicado na página do projeto." },
  { q: "Vocês ajudam a conseguir o financiamento imobiliário?", a: "Orientamos e acompanhamos o processo de financiamento junto às instituições financeiras, para que ele seja mais ágil e menos burocrático. A aprovação do crédito e as condições são definidas pela instituição financeira." },
  { q: "Qual a diferença entre execução e gerenciamento de obra?", a: "Na execução, a obra é construída com mão de obra qualificada e material de primeira linha, com acompanhamento de todas as etapas. No gerenciamento, você deixa tudo por nossa conta e não precisa se preocupar com o dia a dia da obra." },
  { q: "Vocês fazem regularização de obras?", a: "Sim. Elaboramos os projetos necessários para regularizar obras residenciais e comerciais, seguindo as normas e os requisitos exigidos." },
  { q: "Onde fica o escritório da Macchio?", a: `Na Rua XV de Novembro, 336, sala 01, Centro, Rio do Sul/SC, CEP ${CEP}. Também atendemos pelo WhatsApp ${PHONE} e pelo e-mail ${EMAIL}.` },
];

// ---------- dados estruturados ----------
export const ORG_REF = { "@id": `${SITE}#empresa` };
export const SITE_REF = { "@id": `${SITE}#site` };
export const ORG = {
  "@type": ["GeneralContractor", "RealEstateAgent"],
  "@id": `${SITE}#empresa`,
  name: "Macchio Engenharia e Negócios Imobiliários",
  alternateName: "Macchio Engenharia",
  legalName: "Macchio Engenharia e Negócios Imobiliários Ltda",
  taxID: CNPJ,
  url: SITE,
  logo: `${SITE}assets/img/logo-macchio.png`,
  image: `${SITE}assets/img/og-macchio.jpg`,
  description: "Engenharia e imobiliária em Rio do Sul/SC: projetos de engenharia, regularização, execução e gerenciamento de obras, orientação em financiamento imobiliário e compra e venda de imóveis.",
  telephone: "+55 47 99172-3557",
  email: EMAIL,
  address: { "@type": "PostalAddress", streetAddress: "Rua XV de Novembro, 336, sala 01", addressLocality: "Rio do Sul", addressRegion: "SC", postalCode: CEP, addressCountry: "BR" },
  areaServed: { "@type": "City", name: "Rio do Sul" },
  founder: { "@type": "Person", name: "Djonas Roberto Matias", jobTitle: "Engenheiro civil e corretor de imóveis" },
  sameAs: [INSTAGRAM, FACEBOOK],
  knowsAbout: ["Projetos de engenharia civil", "Regularização de obras", "Execução de obras", "Gerenciamento de obras", "Financiamento imobiliário", "Compra e venda de imóveis"],
};
export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
export const breadcrumb = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + url })),
});

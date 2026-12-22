// Recebe /api/contato/ no site oficial; o resto do site é estático (pasta dist).
import { contato } from "./contato.mjs";

export default contato({
  marca: "Macchio Engenharia",
  de: "formulario@site.macchioengenharia.com.br",
  para: "contato@macchioengenharia.com.br",
  voltar: "/contato/",
  // Mesmas chaves de INTERESTS em src/data/site.ts.
  assuntos: {
    projetos: "Projetos de engenharia",
    obras: "Execução ou gerenciamento de obra",
    financiamento: "Financiamento imobiliário",
    imoveis: "Compra ou venda de imóvel",
    regularizacao: "Regularização de obra",
    outro: "Outro assunto",
  },
});

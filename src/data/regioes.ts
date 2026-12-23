/**
 * Páginas "Onde atendemos" (estados e capitais).
 * Reconstruído a partir da versão publicada em 11/11/2026 (v15).
 */

export const SETORES = {
  frigorificos: { titulo: "Frigoríficos e carnes", texto: "No processamento de carnes, a mangueira transfere líquidos de processo com terminais sanitários em aço inox.", linha: "FlexFood", href: "/flexfood" },
  laticinios: { titulo: "Laticínios", texto: "Do recebimento do leite ao envase, a FlexMilk liga caminhões, tanques e linhas. O tubo interno liso facilita a higienização entre lotes.", linha: "FlexMilk", href: "/flexmilk" },
  alimentos: { titulo: "Alimentos e agroindústria", texto: "Para molhos, óleos, polpas e produtos viscosos, a mangueira é montada na bitola e na conexão pedidas e entra direto na linha de produção.", linha: "FlexFood", href: "/flexfood" },
  // As linhas deste site são sanitárias: não indicar linha para química (MS-02).
  quimica: { titulo: "Química e petroquímica", texto: "As linhas deste site são sanitárias. Para produtos químicos, envie o fluido, a concentração e a temperatura, e a equipe confirma se há uma mangueira adequada.", linha: "", href: "/orcamento" },
  bebidas: { titulo: "Bebidas e sucos", texto: "Cervejarias, fábricas de sucos e de refrigerantes transferem líquidos o dia todo. A FlexFood é atóxica e vem com a conexão sanitária do seu equipamento.", linha: "FlexFood", href: "/flexfood" },
  farma: { titulo: "Farmacêutico e cosmético", texto: "Em linhas de fármacos e cosméticos a limpeza pesa. A FlexPharma é montada sob medida, com terminais em aço inox.", linha: "FlexPharma", href: "/flexpharma" },
} as const;

export type SetorId = keyof typeof SETORES;

/** Artigo do nome: "a" (na Bahia), "o" (no Paraná) ou "" (em Goiás). */
type Artigo = "a" | "o" | "";

export interface Estado {
  slug: string;
  artigo: Artigo;
  nome: string;
  uf: string;
  regiao: "Sudeste" | "Sul" | "Centro-Oeste" | "Nordeste" | "Norte";
  contexto: string;
  setores: SetorId[];
  cidades: string[];
  capital?: { nome: string; slug: string; artigo?: Artigo };
}

export const ESTADOS: Estado[] = [
  { slug: "acre", artigo: "o", nome: "Acre", uf: "AC", regiao: "Norte", contexto: "A agroindústria acreana se apoia na pecuária e no beneficiamento de produtos da floresta.", setores: ["frigorificos", "laticinios", "alimentos"], cidades: ["Rio Branco", "Cruzeiro do Sul", "Sena Madureira"], capital: { nome: "Rio Branco", slug: "rio-branco" } },
  { slug: "alagoas", artigo: "", nome: "Alagoas", uf: "AL", regiao: "Nordeste", contexto: "Alagoas combina a agroindústria do açúcar e dos laticínios com o polo químico da região de Maceió.", setores: ["alimentos", "laticinios", "quimica"], cidades: ["Maceió", "Arapiraca", "Marechal Deodoro"], capital: { nome: "Maceió", slug: "maceio" } },
  { slug: "amapa", artigo: "o", nome: "Amapá", uf: "AP", regiao: "Norte", contexto: "Polpas de frutas regionais, pescado e bebidas puxam a demanda por linhas sanitárias no estado.", setores: ["alimentos", "bebidas", "frigorificos"], cidades: ["Macapá", "Santana"], capital: { nome: "Macapá", slug: "macapa" } },
  { slug: "amazonas", artigo: "o", nome: "Amazonas", uf: "AM", regiao: "Norte", contexto: "O Polo Industrial de Manaus reúne fábricas de bebidas, cosméticos e produtos de higiene.", setores: ["bebidas", "farma", "alimentos"], cidades: ["Manaus", "Itacoatiara"], capital: { nome: "Manaus", slug: "manaus" } },
  { slug: "bahia", artigo: "a", nome: "Bahia", uf: "BA", regiao: "Nordeste", contexto: "A Bahia tem polo químico em Camaçari, bacias leiteiras no interior e fruticultura irrigada no Vale do São Francisco.", setores: ["quimica", "laticinios", "bebidas"], cidades: ["Salvador", "Camaçari", "Feira de Santana", "Vitória da Conquista", "Juazeiro"], capital: { nome: "Salvador", slug: "salvador" } },
  { slug: "ceara", artigo: "o", nome: "Ceará", uf: "CE", regiao: "Nordeste", contexto: "Fortaleza e a região metropolitana concentram indústrias de alimentos, sucos e bebidas.", setores: ["alimentos", "bebidas", "laticinios"], cidades: ["Fortaleza", "Maracanaú", "Eusébio", "Sobral"], capital: { nome: "Fortaleza", slug: "fortaleza" } },
  { slug: "distrito-federal", artigo: "o", nome: "Distrito Federal", uf: "DF", regiao: "Centro-Oeste", contexto: "Indústrias de alimentos, bebidas e laboratórios atendem o consumo da capital e do entorno.", setores: ["alimentos", "farma", "bebidas"], cidades: ["Brasília", "Taguatinga", "Ceilândia"] },
  { slug: "espirito-santo", artigo: "o", nome: "Espírito Santo", uf: "ES", regiao: "Sudeste", contexto: "O estado tem tradição em café e derivados, além de laticínios e indústrias de alimentos.", setores: ["alimentos", "laticinios", "bebidas"], cidades: ["Vitória", "Serra", "Cariacica", "Vila Velha", "Linhares"], capital: { nome: "Vitória", slug: "vitoria" } },
  { slug: "goias", artigo: "", nome: "Goiás", uf: "GO", regiao: "Centro-Oeste", contexto: "Goiás abriga o polo farmacêutico de Anápolis e forte cadeia de laticínios e carnes.", setores: ["farma", "laticinios", "frigorificos"], cidades: ["Goiânia", "Anápolis", "Rio Verde", "Catalão"], capital: { nome: "Goiânia", slug: "goiania" } },
  { slug: "maranhao", artigo: "o", nome: "Maranhão", uf: "MA", regiao: "Nordeste", contexto: "A indústria de alimentos e bebidas se concentra em São Luís e no eixo de Imperatriz.", setores: ["alimentos", "bebidas", "laticinios"], cidades: ["São Luís", "Imperatriz", "Timon"], capital: { nome: "São Luís", slug: "sao-luis" } },
  { slug: "mato-grosso-do-sul", artigo: "o", nome: "Mato Grosso do Sul", uf: "MS", regiao: "Centro-Oeste", contexto: "Frigoríficos, laticínios e agroindústria sustentam a demanda por mangueiras sanitárias no estado.", setores: ["frigorificos", "laticinios", "alimentos"], cidades: ["Campo Grande", "Dourados", "Três Lagoas"], capital: { nome: "Campo Grande", slug: "campo-grande" } },
  { slug: "mato-grosso", artigo: "o", nome: "Mato Grosso", uf: "MT", regiao: "Centro-Oeste", contexto: "A agroindústria de carnes, grãos e óleos vegetais domina a produção industrial de Mato Grosso.", setores: ["frigorificos", "alimentos", "laticinios"], cidades: ["Cuiabá", "Várzea Grande", "Rondonópolis", "Sorriso", "Lucas do Rio Verde"], capital: { nome: "Cuiabá", slug: "cuiaba" } },
  { slug: "minas-gerais", artigo: "", nome: "Minas Gerais", uf: "MG", regiao: "Sudeste", contexto: "Minas tem uma das maiores cadeias de laticínios do país, além de cervejarias, indústria farmacêutica e alimentos.", setores: ["laticinios", "bebidas", "farma"], cidades: ["Belo Horizonte", "Juiz de Fora", "Uberlândia", "Uberaba", "Montes Claros", "Pouso Alegre", "Barbacena", "Itaúna"], capital: { nome: "Belo Horizonte", slug: "belo-horizonte" } },
  { slug: "para", artigo: "o", nome: "Pará", uf: "PA", regiao: "Norte", contexto: "Polpas, açaí, laticínios e frigoríficos formam o núcleo da indústria alimentícia paraense.", setores: ["alimentos", "laticinios", "frigorificos"], cidades: ["Belém", "Ananindeua", "Marabá", "Santarém"], capital: { nome: "Belém", slug: "belem" } },
  { slug: "paraiba", artigo: "a", nome: "Paraíba", uf: "PB", regiao: "Nordeste", contexto: "Bebidas, alimentos e laticínios têm presença na região de João Pessoa e Campina Grande.", setores: ["bebidas", "alimentos", "laticinios"], cidades: ["João Pessoa", "Campina Grande", "Santa Rita", "Bayeux"], capital: { nome: "João Pessoa", slug: "joao-pessoa" } },
  { slug: "parana", artigo: "o", nome: "Paraná", uf: "PR", regiao: "Sul", contexto: "O Paraná tem forte agroindústria de laticínios, aves e bebidas, espalhada do litoral ao oeste do estado.", setores: ["laticinios", "alimentos", "bebidas"], cidades: ["Curitiba", "Londrina", "Maringá", "Cascavel", "Ponta Grossa", "Toledo", "São José dos Pinhais"], capital: { nome: "Curitiba", slug: "curitiba" } },
  { slug: "pernambuco", artigo: "", nome: "Pernambuco", uf: "PE", regiao: "Nordeste", contexto: "Pernambuco reúne bebidas, alimentos, laticínios no agreste e um polo farmacêutico em crescimento.", setores: ["bebidas", "farma", "laticinios"], cidades: ["Recife", "Jaboatão dos Guararapes", "Cabo de Santo Agostinho", "Caruaru", "Petrolina", "Goiana"], capital: { nome: "Recife", slug: "recife" } },
  { slug: "piaui", artigo: "o", nome: "Piauí", uf: "PI", regiao: "Nordeste", contexto: "Mel, castanha de caju, sucos e laticínios movimentam a agroindústria piauiense.", setores: ["alimentos", "bebidas", "laticinios"], cidades: ["Teresina", "Parnaíba", "Picos"], capital: { nome: "Teresina", slug: "teresina" } },
  { slug: "rio-de-janeiro", artigo: "o", nome: "Rio de Janeiro", uf: "RJ", regiao: "Sudeste", contexto: "O estado tem cervejarias e fábricas de bebidas, indústria farmacêutica e cosmética e polo químico.", setores: ["bebidas", "farma", "quimica"], cidades: ["Rio de Janeiro", "Duque de Caxias", "Petrópolis", "Resende", "Volta Redonda", "Nova Friburgo"], capital: { nome: "Rio de Janeiro", slug: "rio-de-janeiro", artigo: "o" } },
  { slug: "rio-grande-do-norte", artigo: "o", nome: "Rio Grande do Norte", uf: "RN", regiao: "Nordeste", contexto: "Fruticultura, sucos, laticínios e alimentos atendem o mercado potiguar e a exportação.", setores: ["alimentos", "bebidas", "laticinios"], cidades: ["Natal", "Mossoró", "Parnamirim"], capital: { nome: "Natal", slug: "natal" } },
  { slug: "rio-grande-do-sul", artigo: "o", nome: "Rio Grande do Sul", uf: "RS", regiao: "Sul", contexto: "O Rio Grande do Sul combina laticínios, vinícolas e sucos de uva na Serra Gaúcha, cervejarias e frigoríficos.", setores: ["laticinios", "bebidas", "frigorificos"], cidades: ["Porto Alegre", "Caxias do Sul", "Bento Gonçalves", "Passo Fundo", "Santa Maria", "Pelotas", "Lajeado", "Canoas"], capital: { nome: "Porto Alegre", slug: "porto-alegre" } },
  { slug: "rondonia", artigo: "", nome: "Rondônia", uf: "RO", regiao: "Norte", contexto: "A pecuária leiteira e de corte puxa os laticínios e frigoríficos de Rondônia.", setores: ["laticinios", "frigorificos", "alimentos"], cidades: ["Porto Velho", "Ji-Paraná", "Ariquemes", "Vilhena"], capital: { nome: "Porto Velho", slug: "porto-velho" } },
  { slug: "roraima", artigo: "", nome: "Roraima", uf: "RR", regiao: "Norte", contexto: "A agroindústria roraimense atende o mercado local com alimentos e bebidas regionais.", setores: ["alimentos", "bebidas", "frigorificos"], cidades: ["Boa Vista", "Rorainópolis"], capital: { nome: "Boa Vista", slug: "boa-vista" } },
  { slug: "santa-catarina", artigo: "", nome: "Santa Catarina", uf: "SC", regiao: "Sul", contexto: "Santa Catarina tem frigoríficos e avicultura no oeste, cervejarias no Vale do Itajaí e indústria de alimentos.", setores: ["frigorificos", "bebidas", "alimentos"], cidades: ["Florianópolis", "Joinville", "Blumenau", "Chapecó", "Itajaí", "Criciúma", "Jaraguá do Sul"], capital: { nome: "Florianópolis", slug: "florianopolis" } },
  { slug: "sao-paulo", artigo: "", nome: "São Paulo", uf: "SP", regiao: "Sudeste", contexto: "São Paulo reúne o maior parque industrial do país, de alimentos, bebidas e laticínios a farmacêutico e cosmético.", setores: ["alimentos", "farma", "laticinios"], cidades: ["São Paulo", "Campinas", "Guarulhos", "Ribeirão Preto", "Sorocaba", "São José dos Campos", "Santo André", "Osasco", "Jundiaí", "Piracicaba"], capital: { nome: "São Paulo", slug: "sao-paulo" } },
  { slug: "sergipe", artigo: "", nome: "Sergipe", uf: "SE", regiao: "Nordeste", contexto: "Citros e sucos, laticínios e alimentos movimentam a indústria sergipana.", setores: ["bebidas", "laticinios", "alimentos"], cidades: ["Aracaju", "Nossa Senhora do Socorro", "Lagarto"], capital: { nome: "Aracaju", slug: "aracaju" } },
  { slug: "tocantins", artigo: "o", nome: "Tocantins", uf: "TO", regiao: "Norte", contexto: "Frigoríficos, laticínios e agroindústria de grãos sustentam a indústria tocantinense.", setores: ["frigorificos", "laticinios", "alimentos"], cidades: ["Palmas", "Araguaína", "Gurupi"], capital: { nome: "Palmas", slug: "palmas" } },
];

export const REGIOES = ["Sudeste", "Sul", "Centro-Oeste", "Nordeste", "Norte"] as const;

/* ---------- Preposições com artigo: "na Bahia", "do Paraná", "em Goiás" ---------- */
type ComArtigo = { nome: string; artigo?: Artigo };
const contrai = (prep: "em" | "de", a: Artigo | undefined) =>
  !a ? prep : prep === "em" ? (a === "a" ? "na" : "no") : a === "a" ? "da" : "do";
/** "na Bahia", "no Paraná", "em Goiás" */
export const em = (x: ComArtigo) => `${contrai("em", x.artigo)} ${x.nome}`;
/** "da Bahia", "do Paraná", "de Goiás" */
export const de = (x: ComArtigo) => `${contrai("de", x.artigo)} ${x.nome}`;
/** "a Bahia", "o Paraná", "Goiás" */
export const comArtigo = (x: ComArtigo) => (x.artigo ? `${x.artigo} ${x.nome}` : x.nome);
/** "para a Bahia", "para o Paraná", "para Goiás" */
export const para = (x: ComArtigo) => `para ${comArtigo(x)}`;

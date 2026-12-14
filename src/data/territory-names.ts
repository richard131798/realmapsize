import type { LocaleCode } from './locales';

/**
 * Native localized names for all 46 RealMapSize territories across the 7 non-EN locales.
 * Each entry is [fullName, shortName] (or a single string when full === short).
 */
export const TERRITORY_LOCAL_NAMES: Record<
  string,
  Partial<Record<Exclude<LocaleCode, 'en'>, string | [string, string]>>
> = {
  usa: {
    es: ['Estados Unidos', 'EE. UU.'],
    pt: ['Estados Unidos', 'EUA'],
    ja: ['アメリカ合衆国', 'アメリカ'],
    de: ['Vereinigte Staaten', 'USA'],
    fr: ['États-Unis', 'États-Unis'],
    ko: ['미국', '미국'],
    zh: ['美国', '美国'],
  },
  china: { es: 'China', pt: 'China', ja: '中国', de: 'China', fr: 'Chine', ko: '중국', zh: '中国' },
  russia: { es: 'Rusia', pt: 'Rússia', ja: 'ロシア', de: 'Russland', fr: 'Russie', ko: '러시아', zh: '俄罗斯' },
  india: { es: 'India', pt: 'Índia', ja: 'インド', de: 'Indien', fr: 'Inde', ko: '인도', zh: '印度' },
  brazil: { es: 'Brasil', pt: 'Brasil', ja: 'ブラジル', de: 'Brasilien', fr: 'Brésil', ko: '브라질', zh: '巴西' },
  australia: { es: 'Australia', pt: 'Austrália', ja: 'オーストラリア', de: 'Australien', fr: 'Australie', ko: '호주', zh: '澳大利亚' },
  canada: { es: 'Canadá', pt: 'Canadá', ja: 'カナダ', de: 'Kanada', fr: 'Canada', ko: '캐나다', zh: '加拿大' },
  greenland: { es: 'Groenlandia', pt: 'Groenlândia', ja: 'グリーンランド', de: 'Grönland', fr: 'Groenland', ko: '그린란드', zh: '格陵兰' },
  japan: { es: 'Japón', pt: 'Japão', ja: '日本', de: 'Japan', fr: 'Japon', ko: '일본', zh: '日本' },
  uk: {
    es: ['Reino Unido', 'Reino Unido'],
    pt: ['Reino Unido', 'Reino Unido'],
    ja: ['イギリス', 'イギリス'],
    de: ['Vereinigtes Königreich', 'UK'],
    fr: ['Royaume-Uni', 'Royaume-Uni'],
    ko: ['영국', '영국'],
    zh: ['英国', '英国'],
  },
  france: { es: 'Francia', pt: 'França', ja: 'フランス', de: 'Frankreich', fr: 'France', ko: '프랑스', zh: '法国' },
  germany: { es: 'Alemania', pt: 'Alemanha', ja: 'ドイツ', de: 'Deutschland', fr: 'Allemagne', ko: '독일', zh: '德国' },
  italy: { es: 'Italia', pt: 'Itália', ja: 'イタリア', de: 'Italien', fr: 'Italie', ko: '이탈리아', zh: '意大利' },
  spain: { es: 'España', pt: 'Espanha', ja: 'スペイン', de: 'Spanien', fr: 'Espagne', ko: '스페인', zh: '西班牙' },
  mexico: { es: 'México', pt: 'México', ja: 'メキシコ', de: 'Mexiko', fr: 'Mexique', ko: '멕시코', zh: '墨西哥' },
  texas: { es: 'Texas', pt: 'Texas', ja: 'テキサス州', de: 'Texas', fr: 'Texas', ko: '텍사스주', zh: '得克萨斯州' },
  california: { es: 'California', pt: 'Califórnia', ja: 'カリフォルニア州', de: 'Kalifornien', fr: 'Californie', ko: '캘리포니아주', zh: '加利福尼亚州' },
  alaska: { es: 'Alaska', pt: 'Alasca', ja: 'アラスカ州', de: 'Alaska', fr: 'Alaska', ko: '알래스카주', zh: '阿拉斯加州' },
  indonesia: { es: 'Indonesia', pt: 'Indonésia', ja: 'インドネシア', de: 'Indonesien', fr: 'Indonésie', ko: '인도네시아', zh: '印度尼西亚' },
  egypt: { es: 'Egipto', pt: 'Egito', ja: 'エジプト', de: 'Ägypten', fr: 'Égypte', ko: '이집트', zh: '埃及' },
  'south-africa': { es: 'Sudáfrica', pt: 'África do Sul', ja: '南アフリカ', de: 'Südafrika', fr: 'Afrique du Sud', ko: '남아프리카공화국', zh: '南非' },
  argentina: { es: 'Argentina', pt: 'Argentina', ja: 'アルゼンチン', de: 'Argentinien', fr: 'Argentine', ko: '아르헨티나', zh: '阿根廷' },
  'south-korea': { es: 'Corea del Sur', pt: 'Coreia do Sul', ja: '韓国', de: 'Südkorea', fr: 'Corée du Sud', ko: '대한민국', zh: '韩国' },
  ukraine: { es: 'Ucrania', pt: 'Ucrânia', ja: 'ウクライナ', de: 'Ukraine', fr: 'Ukraine', ko: '우크라이나', zh: '乌克兰' },
  poland: { es: 'Polonia', pt: 'Polônia', ja: 'ポーランド', de: 'Polen', fr: 'Pologne', ko: '폴란드', zh: '波兰' },
  turkey: { es: 'Turquía', pt: 'Turquia', ja: 'トルコ', de: 'Türkei', fr: 'Turquie', ko: '튀르키예', zh: '土耳其' },
  'saudi-arabia': { es: 'Arabia Saudita', pt: 'Arábia Saudita', ja: 'サウジアラビア', de: 'Saudi-Arabien', fr: 'Arabie saoudite', ko: '사우디아라비아', zh: '沙特阿拉伯' },
  nigeria: { es: 'Nigeria', pt: 'Nigéria', ja: 'ナイジェリア', de: 'Nigeria', fr: 'Nigeria', ko: '나이지리아', zh: '尼日利亚' },
  kenya: { es: 'Kenia', pt: 'Quênia', ja: 'ケニア', de: 'Kenia', fr: 'Kenya', ko: '케냐', zh: '肯尼亚' },
  'new-zealand': { es: 'Nueva Zelanda', pt: 'Nova Zelândia', ja: 'ニュージーランド', de: 'Neuseeland', fr: 'Nouvelle-Zélande', ko: '뉴질랜드', zh: '新西兰' },
  sweden: { es: 'Suecia', pt: 'Suécia', ja: 'スウェーデン', de: 'Schweden', fr: 'Suède', ko: '스웨덴', zh: '瑞典' },
  norway: { es: 'Noruega', pt: 'Noruega', ja: 'ノルウェー', de: 'Norwegen', fr: 'Norvège', ko: '노르웨이', zh: '挪威' },
  iceland: { es: 'Islandia', pt: 'Islândia', ja: 'アイスランド', de: 'Island', fr: 'Islande', ko: '아이슬란드', zh: '冰岛' },
  vietnam: { es: 'Vietnam', pt: 'Vietnã', ja: 'ベトナム', de: 'Vietnam', fr: 'Viêt Nam', ko: '베트남', zh: '越南' },
  thailand: { es: 'Tailandia', pt: 'Tailândia', ja: 'タイ', de: 'Thailand', fr: 'Thaïlande', ko: '태국', zh: '泰国' },
  philippines: { es: 'Filipinas', pt: 'Filipinas', ja: 'フィリピン', de: 'Philippinen', fr: 'Philippines', ko: '필리핀', zh: '菲律宾' },
  colombia: { es: 'Colombia', pt: 'Colômbia', ja: 'コロンビア', de: 'Kolumbien', fr: 'Colombie', ko: '콜롬비아', zh: '哥伦比亚' },
  peru: { es: 'Perú', pt: 'Peru', ja: 'ペルー', de: 'Peru', fr: 'Pérou', ko: '페루', zh: '秘鲁' },
  chile: { es: 'Chile', pt: 'Chile', ja: 'チリ', de: 'Chile', fr: 'Chili', ko: '칠레', zh: '智利' },
  madagascar: { es: 'Madagascar', pt: 'Madagascar', ja: 'マダガスカル', de: 'Madagaskar', fr: 'Madagascar', ko: '마다가스카르', zh: '马达加斯加' },
  mongolia: { es: 'Mongolia', pt: 'Mongólia', ja: 'モンゴル', de: 'Mongolei', fr: 'Mongolie', ko: '몽골', zh: '蒙古' },
  kazakhstan: { es: 'Kazajistán', pt: 'Cazaquistão', ja: 'カザフスタン', de: 'Kasachstan', fr: 'Kazakhstan', ko: '카자흐스탄', zh: '哈萨克斯坦' },
  'dr-congo': {
    es: ['RD del Congo', 'RD Congo'],
    pt: ['RD do Congo', 'RD Congo'],
    ja: ['コンゴ民主共和国', 'コンゴ民'],
    de: ['DR Kongo', 'DR Kongo'],
    fr: ['RD Congo', 'RD Congo'],
    ko: ['콩고민주공화국', 'DR콩고'],
    zh: ['刚果民主共和国', '刚果(金)'],
  },
  iran: { es: 'Irán', pt: 'Irã', ja: 'イラン', de: 'Iran', fr: 'Iran', ko: '이란', zh: '伊朗' },
  africa: { es: 'África', pt: 'África', ja: 'アフリカ', de: 'Afrika', fr: 'Afrique', ko: '아프리카', zh: '非洲' },
  europe: {
    es: ['Europa (Continental)', 'Europa'],
    pt: ['Europa (Continental)', 'Europa'],
    ja: ['ヨーロッパ大陸', 'ヨーロッパ'],
    de: ['Europa (Festland)', 'Europa'],
    fr: ['Europe (Continentale)', 'Europe'],
    ko: ['유럽 대륙', '유럽'],
    zh: ['欧洲大陆', '欧洲'],
  },
};

export function getLocalTerritoryName(id: string, lang: LocaleCode, fallback: string): string {
  if (lang === 'en') return fallback;
  const entry = TERRITORY_LOCAL_NAMES[id]?.[lang];
  if (!entry) return fallback;
  return Array.isArray(entry) ? entry[0] : entry;
}

export function getLocalTerritoryShortName(id: string, lang: LocaleCode, fallback: string): string {
  if (lang === 'en') return fallback;
  const entry = TERRITORY_LOCAL_NAMES[id]?.[lang];
  if (!entry) return fallback;
  return Array.isArray(entry) ? entry[1] : entry;
}

export function formatRatioText(template: string, big: string, small: string, r: string | number): string {
  return template
    .replace(/\{big\}/g, big)
    .replace(/\{small\}/g, small)
    .replace(/\{r\}/g, String(r));
}

import type { LocaleCode } from './locales';

export interface GuideSummaryLocal {
  title: string;
  desc: string;
}

export interface LocaleExtra {
  allDuels: string;
  guidesHeading: string;
  minLabel: string;
  ratioTemplate: string;
  areaCompareTemplate: string;
  randomDuel: string;
  readBreakdown: string;
  mobileDragHint: string;
  posterTrueArea: string;
  compareOnMap: string;
  practiceBtn: string;
  practiceBadge: string;
  continents: Record<string, string>;
  nextResetIn: string;
  oldChallengeNote: string;
  duelTied: string;
  ukVsJapanCta: string;
  guideSummaries: Record<string, GuideSummaryLocal>;
}

export const LOCALE_EXTRAS: Record<LocaleCode, LocaleExtra> = {
  en: {
    allDuels: 'All 65 Duels →',
    guidesHeading: 'Cartography & Scale Guides',
    minLabel: 'min',
    ratioTemplate: '{small} fits inside {big}: {r}×',
    areaCompareTemplate: '{big} ({bigArea}) is {r}× larger than {small} ({smallArea}).',
    randomDuel: 'Random Duel',
    readBreakdown: 'Read full breakdown',
    mobileDragHint: 'Drag outlines north/south to rescale',
    posterTrueArea: 'TRUE AREA',
    compareOnMap: 'Compare 1:1 on Map →',
    practiceBtn: 'Play Random Practice 5-Round',
    practiceBadge: 'PRACTICE',
    continents: {
      'North America': 'North America',
      'South America': 'South America',
      'Europe': 'Europe',
      'Asia': 'Asia',
      'Africa': 'Africa',
      'Oceania': 'Oceania',
      'Europe / Asia': 'Europe / Asia',
      'Asia / Europe': 'Asia / Europe',
    },
    nextResetIn: 'Next UTC puzzle in',
    oldChallengeNote: 'This challenge link is from Atlas #{day}. Playing today’s puzzle (#{today}) instead.',
    duelTied: 'You tied your friend’s score!',
    ukVsJapanCta: 'UK vs Japan →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'Mercator Projection Distortion Math',
        desc: 'How sec(φ) linear stretch and sec²(φ) areal inflation warp high-latitude countries on flat web maps.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'Why Greenland Looks Bigger Than Africa',
        desc: 'Why a 2.17M km² island rivals a 30.37M km² continent on classroom charts—and what happens at the Equator.',
      },
      'us-states-compared-to-european-countries': {
        title: 'US States vs European Countries',
        desc: 'True-scale comparisons of Texas, California, and Alaska overlaid across France, Germany, Spain, and the UK.',
      },
      'true-island-and-archipelago-sizes': {
        title: 'True Island & Archipelago Sizes',
        desc: 'Comparing Japan, Indonesia, Madagascar, New Zealand, and the UK by real land area and coastal span.',
      },
    },
  },
  es: {
    allDuels: 'Ver los 65 duelos →',
    guidesHeading: 'Guías de Cartografía y Escala',
    minLabel: 'min',
    ratioTemplate: '{big} es {r}× más grande que {small}',
    areaCompareTemplate: '{big} ({bigArea}) es {r}× más grande que {small} ({smallArea}).',
    randomDuel: 'Duelo al azar',
    readBreakdown: 'Ver análisis completo',
    mobileDragHint: 'Arrastra norte/sur para ver la escala real',
    posterTrueArea: 'ÁREA REAL',
    compareOnMap: 'Comparar 1:1 en el mapa →',
    practiceBtn: 'Jugar práctica aleatoria (5 rondas)',
    practiceBadge: 'PRÁCTICA',
    continents: {
      'North America': 'América del Norte',
      'South America': 'América del Sur',
      'Europe': 'Europa',
      'Asia': 'Asia',
      'Africa': 'África',
      'Oceania': 'Oceanía',
      'Europe / Asia': 'Europa / Asia',
      'Asia / Europe': 'Asia / Europa',
    },
    nextResetIn: 'Próximo reto UTC en',
    oldChallengeNote: 'Este reto corresponde al Atlas #{day}. Estás jugando el reto de hoy (#{today}).',
    duelTied: '¡Empataste la puntuación de tu amigo!',
    ukVsJapanCta: 'Reino Unido vs Japón →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'Matemáticas de la Distorsión Mercator',
        desc: 'Cómo el factor sec(φ) y sec²(φ) infla las áreas cercanas a los polos en mapas web planos.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'Por qué Groenlandia parece mayor que África',
        desc: 'Por qué una isla de 2,17M km² parece rivalizar con un continente de 30,37M km² en los mapas escolares.',
      },
      'us-states-compared-to-european-countries': {
        title: 'Estados de EE. UU. frente a Europa',
        desc: 'Texas, California y Alaska superpuestos a escala real sobre España, Francia, Alemania y el Reino Unido.',
      },
      'true-island-and-archipelago-sizes': {
        title: 'Tamaño Real de Islas y Archipiélagos',
        desc: 'Japón, Indonesia, Madagascar, Nueva Zelanda y Reino Unido medidos por área real y extensión costera.',
      },
    },
  },
  pt: {
    allDuels: 'Ver os 65 duelos →',
    guidesHeading: 'Guias de Cartografia e Escala',
    minLabel: 'min',
    ratioTemplate: '{big} é {r}× maior que {small}',
    areaCompareTemplate: '{big} ({bigArea}) é {r}× maior que {small} ({smallArea}).',
    randomDuel: 'Duelo aleatório',
    readBreakdown: 'Ver análise completa',
    mobileDragHint: 'Arraste norte/sul para reescalar',
    posterTrueArea: 'ÁREA REAL',
    compareOnMap: 'Comparar 1:1 no mapa →',
    practiceBtn: 'Jogar prática aleatória (5 rodadas)',
    practiceBadge: 'PRÁTICA',
    continents: {
      'North America': 'América do Norte',
      'South America': 'América do Sul',
      'Europe': 'Europa',
      'Asia': 'Ásia',
      'Africa': 'África',
      'Oceania': 'Oceania',
      'Europe / Asia': 'Europa / Ásia',
      'Asia / Europe': 'Ásia / Europa',
    },
    nextResetIn: 'Próximo desafio UTC em',
    oldChallengeNote: 'Este link é do Atlas #{day}. Você está jogando o desafio de hoje (#{today}).',
    duelTied: 'Você empatou com seu amigo!',
    ukVsJapanCta: 'Reino Unido vs Japão →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'Matemática da Distorção de Mercator',
        desc: 'Como sec(φ) e sec²(φ) ampliam países de alta latitude nos mapas digitais planos.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'Por que a Groenlândia parece maior que a África',
        desc: 'Como uma ilha de 2,17M km² parece igualar um continente de 30,37M km² em mapas tradicionais.',
      },
      'us-states-compared-to-european-countries': {
        title: 'Estados dos EUA vs Países Europeus',
        desc: 'Texas, Califórnia e Alasca sobrepostos em escala 1:1 sobre França, Alemanha, Espanha e Reino Unido.',
      },
      'true-island-and-archipelago-sizes': {
        title: 'Tamanho Real de Ilhas e Arquipélagos',
        desc: 'Japão, Indonésia, Madagascar, Nova Zelândia e Reino Unido comparados por área real e extensão.',
      },
    },
  },
  ja: {
    allDuels: '全65比較を見る →',
    guidesHeading: '地図投影・縮尺ガイド',
    minLabel: '分',
    ratioTemplate: '{big}は{small}の約{r}倍',
    areaCompareTemplate: '{big}（{bigArea}）は{small}（{smallArea}）の約{r}倍です。',
    randomDuel: 'ランダム対決',
    readBreakdown: '詳しい解説を読む',
    mobileDragHint: '南北にドラッグして実寸変化を体感',
    posterTrueArea: '実測面積',
    compareOnMap: '地図で1:1比較する →',
    practiceBtn: 'ランダム練習（5問）をプレイ',
    practiceBadge: '練習モード',
    continents: {
      'North America': '北アメリカ',
      'South America': '南アメリカ',
      'Europe': 'ヨーロッパ',
      'Asia': 'アジア',
      'Africa': 'アフリカ',
      'Oceania': 'オセアニア',
      'Europe / Asia': 'ヨーロッパ / アジア',
      'Asia / Europe': 'アジア / ヨーロッパ',
    },
    nextResetIn: '次のUTC問題まで',
    oldChallengeNote: 'このリンクは過去の問題（Atlas #{day}）です。本日の問題（#{today}）をプレイします。',
    duelTied: '友達と引き分けました！',
    ukVsJapanCta: 'イギリス vs 日本 →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'メルカトル図法の歪み計算式',
        desc: '緯度ごとの sec(φ) 距離倍率と sec²(φ) 面積膨張が世界地図をどう変えるかを解説。',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'グリーンランドがアフリカ並みに見える理由',
        desc: '217万km²の島が3,037万km²の大陸と互角に見える仕組みと赤道での本当の姿。',
      },
      'us-states-compared-to-european-countries': {
        title: '米国主要州 vs ヨーロッパ諸国の実寸比較',
        desc: 'テキサス・カリフォルニア・アラスカをフランスやドイツ、イギリスに1:1で重ねて検証。',
      },
      'true-island-and-archipelago-sizes': {
        title: '島国・群島の本当の大きさと南北距離',
        desc: '日本・インドネシア・マダガスカル・ニュージーランド・英国を実測面積で徹底比較。',
      },
    },
  },
  de: {
    allDuels: 'Alle 65 Vergleiche →',
    guidesHeading: 'Kartografie- & Maßstabs-Ratgeber',
    minLabel: 'Min.',
    ratioTemplate: '{big} ist {r}× größer als {small}',
    areaCompareTemplate: '{big} ({bigArea}) ist {r}× größer als {small} ({smallArea}).',
    randomDuel: 'Zufallsduell',
    readBreakdown: 'Vollständige Analyse',
    mobileDragHint: 'Nord/Süd ziehen für echte cos(φ)-Skalierung',
    posterTrueArea: 'ECHTE FLÄCHE',
    compareOnMap: '1:1 auf Karte vergleichen →',
    practiceBtn: 'Zufällige 5-Runden-Übung starten',
    practiceBadge: 'ÜBUNG',
    continents: {
      'North America': 'Nordamerika',
      'South America': 'Südamerika',
      'Europe': 'Europa',
      'Asia': 'Asien',
      'Africa': 'Afrika',
      'Oceania': 'Ozeanien',
      'Europe / Asia': 'Europa / Asien',
      'Asia / Europe': 'Asien / Europa',
    },
    nextResetIn: 'Nächstes UTC-Rätsel in',
    oldChallengeNote: 'Dieser Link stammt von Atlas #{day}. Du spielst stattdessen das heutige Rätsel (#{today}).',
    duelTied: 'Gleichstand mit deinem Freund!',
    ukVsJapanCta: 'UK vs Japan →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'Mathematik der Mercator-Verzerrung',
        desc: 'Wie sec(φ)-Längenstreckung und sec²(φ)-Flächenverzerrung hohe Breitengrade aufblähen.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'Warum Grönland so groß wie Afrika wirkt',
        desc: 'Weshalb eine 2,17 Mio. km² Insel auf Wandkarten neben einem 30,37 Mio. km² Kontinent besteht.',
      },
      'us-states-compared-to-european-countries': {
        title: 'US-Bundesstaaten vs. europäische Länder',
        desc: 'Texas, Kalifornien und Alaska maßstabsgetreu über Deutschland, Frankreich, Spanien und UK.',
      },
      'true-island-and-archipelago-sizes': {
        title: 'Wahre Größe von Inseln & Archipelen',
        desc: 'Japan, Indonesien, Madagaskar, Neuseeland und das Vereinigte Königreich im realen Vergleich.',
      },
    },
  },
  fr: {
    allDuels: 'Voir les 65 duels →',
    guidesHeading: 'Guides Cartographie & Échelle',
    minLabel: 'min',
    ratioTemplate: '{big} est {r}× plus grand que {small}',
    areaCompareTemplate: '{big} ({bigArea}) est {r}× plus grand que {small} ({smallArea}).',
    randomDuel: 'Duel aléatoire',
    readBreakdown: 'Voir l’analyse complète',
    mobileDragHint: 'Glissez nord/sud pour voir l’échelle réelle',
    posterTrueArea: 'SURFACE RÉELLE',
    compareOnMap: 'Comparer 1:1 sur la carte →',
    practiceBtn: 'Jouer un entraînement (5 manches)',
    practiceBadge: 'ENTRAÎNEMENT',
    continents: {
      'North America': 'Amérique du Nord',
      'South America': 'Amérique du Sud',
      'Europe': 'Europe',
      'Asia': 'Asie',
      'Africa': 'Afrique',
      'Oceania': 'Océanie',
      'Europe / Asia': 'Europe / Asie',
      'Asia / Europe': 'Asie / Europe',
    },
    nextResetIn: 'Prochain défi UTC dans',
    oldChallengeNote: 'Ce lien correspond à l’Atlas #{day}. Vous jouez le défi du jour (#{today}).',
    duelTied: 'Égalité parfaite avec votre ami !',
    ukVsJapanCta: 'Royaume-Uni vs Japon →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: 'Mathématiques de la Distorsion Mercator',
        desc: 'Comment sec(φ) et sec²(φ) gonflent les hautes latitudes sur les cartes numériques.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: 'Pourquoi le Groenland égale l’Afrique',
        desc: 'Pourquoi une île de 2,17 M km² rivalise avec un continent de 30,37 M km² sur les planisphères.',
      },
      'us-states-compared-to-european-countries': {
        title: 'États Américains vs Pays d’Europe',
        desc: 'Texas, Californie et Alaska superposés à l’échelle 1:1 sur la France, l’Allemagne et l’Espagne.',
      },
      'true-island-and-archipelago-sizes': {
        title: 'Vraie Taille des Îles et Archipels',
        desc: 'Japon, Indonésie, Madagascar, Nouvelle-Zélande et Royaume-Uni mesurés sans déformation.',
      },
    },
  },
  ko: {
    allDuels: '65개 비교 전체 보기 →',
    guidesHeading: '지도 투영법 & 축척 가이드',
    minLabel: '분',
    ratioTemplate: '{big} 면적은 {small}의 약 {r}배',
    areaCompareTemplate: '{big}({bigArea})은(는) {small}({smallArea})보다 약 {r}배 넓습니다.',
    randomDuel: '랜덤 대결',
    readBreakdown: '상세 분석 보기',
    mobileDragHint: '윤곽선을 남북으로 드래그해 실제 크기 확인',
    posterTrueArea: '실제 면적',
    compareOnMap: '지도에서 1:1 비교 →',
    practiceBtn: '랜덤 5라운드 연습 플레이',
    practiceBadge: '연습 모드',
    continents: {
      'North America': '북아메리카',
      'South America': '남아메리카',
      'Europe': '유럽',
      'Asia': '아시아',
      'Africa': '아프리카',
      'Oceania': '오세아니아',
      'Europe / Asia': '유럽 / 아시아',
      'Asia / Europe': '아시아 / 유럽',
    },
    nextResetIn: '다음 UTC 문제까지',
    oldChallengeNote: '이전 날짜(Atlas #{day})의 대결 링크입니다. 오늘의 문제(#{today})로 진행됩니다.',
    duelTied: '친구와 동점을 기록했습니다!',
    ukVsJapanCta: '영국 vs 일본 →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: '메르카토르 도법 왜곡 수학 공식',
        desc: '위도별 sec(φ) 선형 확대와 sec²(φ) 면적 과장이 평면 지도를 어떻게 왜곡하는지 해설합니다.',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: '그린란드가 아프리카만큼 커 보이는 이유',
        desc: '217만 km² 섬이 3,037만 km² 대륙과 맞먹어 보이는 착시와 적도 이동 시 실제 비율을 확인하세요.',
      },
      'us-states-compared-to-european-countries': {
        title: '미국 주요 주 vs 유럽 국가 실제 크기',
        desc: '텍사스·캘리포니아·알래스카를 프랑스·독일·스페인·영국 위에 1:1로 직접 겹쳐 비교합니다.',
      },
      'true-island-and-archipelago-sizes': {
        title: '섬나라와 군도의 실제 면적과 길이',
        desc: '일본·인도네시아·마다가스카르·뉴질랜드·영국의 실제 국토 면적과 남북 거리를 비교합니다.',
      },
    },
  },
  zh: {
    allDuels: '查看全部 65 组对比 →',
    guidesHeading: '制图学与投影变形指南',
    minLabel: '分钟',
    ratioTemplate: '{big} 面积约为 {small} 的 {r} 倍',
    areaCompareTemplate: '{big}（{bigArea}）的面积约为 {small}（{smallArea}）的 {r} 倍。',
    randomDuel: '随机对决',
    readBreakdown: '查看完整解析',
    mobileDragHint: '南北拖拽版图，实时观察真实比例变化',
    posterTrueArea: '真实面积',
    compareOnMap: '在地图上 1:1 对比 →',
    practiceBtn: '再来一局随机 5 轮练习',
    practiceBadge: '练习模式',
    continents: {
      'North America': '北美洲',
      'South America': '南美洲',
      'Europe': '欧洲',
      'Asia': '亚洲',
      'Africa': '非洲',
      'Oceania': '大洋洲',
      'Europe / Asia': '欧洲 / 亚洲',
      'Asia / Europe': '亚洲 / 欧洲',
    },
    nextResetIn: '距下期 UTC 题库刷新',
    oldChallengeNote: '该链接来自往期图鉴（#{day}），当前为您加载今日最新题库（#{today}）。',
    duelTied: '你与好友战成平手！',
    ukVsJapanCta: '英国 vs 日本 →',
    guideSummaries: {
      'mercator-projection-distortion-math': {
        title: '墨卡托投影变形数学原理',
        desc: '详解 sec(φ) 线性拉伸与 sec²(φ) 面积放大如何扭曲高纬度国家在平面地图上的比例。',
      },
      'why-greenland-looks-bigger-than-africa': {
        title: '为什么格陵兰看起来比非洲还大',
        desc: '揭秘 217 万 km² 岛屿为何在挂图上媲美 3,037 万 km² 非洲大陆，以及拖到赤道后的真相。',
      },
      'us-states-compared-to-european-countries': {
        title: '美国大州 vs 欧洲各国真实大小',
        desc: '将得克萨斯、加州与阿拉斯加 1:1 叠加在法国、德国、西班牙与英国之上直观对比。',
      },
      'true-island-and-archipelago-sizes': {
        title: '岛国与群岛的真实陆地面积',
        desc: '对比日本、印度尼西亚、马达加斯加、新西兰与英国的真实国土面积与跨度。',
      },
    },
  },
};

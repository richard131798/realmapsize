import { TERRITORY_MAP, mercatorAreaInflation, mercatorLinearScale, type Territory } from './territories';

export type ComparisonCategory =
  | 'mercator-myths'
  | 'us-states'
  | 'giants'
  | 'islands'
  | 'europe-vs-world'
  | 'asia-americas';

export interface ComparisonPairRaw {
  slug: string;
  aId: string;
  bId: string;
  category: ComparisonCategory;
  title: string;
  uniqueIntro: string;
  distortionAngle: string;
  travelContext: string;
  overlayLat?: number;
  overlayLon?: number;
}

export interface ComparisonPair extends ComparisonPairRaw {
  a: Territory;
  b: Territory;
  larger: Territory;
  smaller: Territory;
  ratio: number;
  pctDiff: number;
  aInfl: number;
  bInfl: number;
  aLin: number;
  bLin: number;
  apparentRatioShift: number;
  bullets: string[];
  faqs: { q: string; a: string }[];
}

export const CATEGORY_LABELS: Record<ComparisonCategory, string> = {
  'mercator-myths': 'Mercator Illusions',
  'us-states': 'US States vs World',
  giants: 'Global Giants',
  islands: 'Islands & Archipelagos',
  'europe-vs-world': 'Europe vs World',
  'asia-americas': 'Asia & Americas',
};

const RAW_COMPARISONS: ComparisonPairRaw[] = [
  {
    slug: 'japan-vs-california',
    aId: 'japan',
    bId: 'california',
    category: 'us-states',
    title: 'Japan vs California True Size Comparison | RealMapSize',
    uniqueIntro:
      'Travelers often picture Japan as a tiny island cluster compared with California, yet the two sit in the exact same mid-latitude band (36.2°N vs 37.2°N) and differ by only 12.2% in total area. California covers 423,970 km² while Japan covers 377,975 km², yet Japan stretches nearly twice as far north to south (2,400 km vs 1,240 km) and houses more than three times California’s population.',
    distortionAngle:
      'Because Tokyo and San Francisco sit within one degree of latitude, a standard Mercator map actually gives a surprisingly honest side-by-side preview of Japan versus California, with less than 3% relative projection distortion between them.',
    travelContext:
      'A Shinkansen ride from Hokkaido to Kagoshima covers a latitudinal distance comparable to driving from Seattle down to Baja California (around 10 hours by bullet train or 3 hours by domestic jet).',
    overlayLat: 37.2,
    overlayLon: -119.5,
  },
  {
    slug: 'greenland-vs-africa',
    aId: 'greenland',
    bId: 'africa',
    category: 'mercator-myths',
    title: 'Greenland vs Africa True Size Map | RealMapSize',
    uniqueIntro:
      'Greenland versus Africa is the single most famous distortion in flat cartography. On a Mercator wall map from 1569 or a modern web tile grid, Greenland looks almost identical in area to the entire African continent. In verified 2026 UN measurements, Africa covers 30,370,000 km² while Greenland covers 2,166,086 km², making Africa 14.02 times larger.',
    distortionAngle:
      'Greenland’s geographic center at 71.7°N multiplies its projected Mercator area by 10.1× (+910%), whereas Africa straddles the Equator at 1.5°N with under 1% area inflation.',
    travelContext:
      'Crossing Africa north to south from Tunis to Cape Town takes roughly 11 hours of nonstop flying (8,000 km), more than triple Greenland’s entire 2,670 km length.',
    overlayLat: 5.0,
    overlayLon: 20.0,
  },
  {
    slug: 'texas-vs-europe',
    aId: 'texas',
    bId: 'europe',
    category: 'us-states',
    title: 'Texas vs Europe True Size Overlay | RealMapSize',
    uniqueIntro:
      'When Americans joke about driving across Texas, the comparison to Western Europe puts the scale into sharp focus. Texas spans 695,662 km² (268,596 sq mi), which is larger than any single country wholly inside Europe, though mainland geographic Europe as a whole covers 10,180,000 km² (14.63× Texas). Dragged over Central Europe, Texas stretches from Paris past Vienna and from Amsterdam down to Milan.',
    distortionAngle:
      'Europe’s average latitude (50.0°N) inflates European countries by 2.42× in area on Mercator maps compared with Texas’s 1.38× factor at 31.5°N, making European states look 75% larger relative to Texas than they really are.',
    travelContext:
      'Driving from El Paso to Orange, Texas takes nearly 12 hours nonstop (1,244 km), matching the highway run from Paris to Budapest.',
    overlayLat: 48.0,
    overlayLon: 10.0,
  },
  {
    slug: 'uk-vs-japan',
    aId: 'uk',
    bId: 'japan',
    category: 'islands',
    title: 'UK vs Japan True Size Comparison | RealMapSize',
    uniqueIntro:
      'Both the United Kingdom and Japan are historic island nations, yet their true footprint surprises most map readers. Japan totals 377,975 km² compared with the UK’s 243,610 km², making Japan 55.2% larger (1.55×) in land area while stretching nearly 2.5 times farther from north to south.',
    distortionAngle:
      'Because Great Britain sits far north at 54.4°N (north of Winnipeg), Mercator inflates the UK by 2.95× in area versus 1.54× for Japan at 36.2°N. That 92% projection bias makes the UK appear almost as big as Japan on flat maps.',
    travelContext:
      'London to Inverness takes roughly 8 hours by rail (900 km), while Tokyo to Sapporo and Fukuoka spans 2,400 km across four main islands.',
    overlayLat: 36.2,
    overlayLon: 138.3,
  },
  {
    slug: 'china-vs-usa',
    aId: 'china',
    bId: 'usa',
    category: 'giants',
    title: 'China vs USA True Size Comparison | RealMapSize',
    uniqueIntro:
      'China and the United States are geographic twins in scale and mid-latitude climate. Total area including coastal waters and Alaska places the United States at 9,833,517 km² and China at 9,596,961 km², a gap of just 2.5%. Compare only the 48 contiguous US states (8,080,464 km²), however, and China is 18.8% larger.',
    distortionAngle:
      'Because Alaska pushes the US geographic footprint above 60°N, Mercator visually inflates the United States more than China (whose centroid sits at 35.8°N), creating a misleading impression that the US towers over China.',
    travelContext:
      'A direct flight from Shanghai to Urumqi takes around 5 hours 30 minutes (3,900 km), almost identical to flying New York to Los Angeles.',
    overlayLat: 39.5,
    overlayLon: -98.35,
  },
  {
    slug: 'india-vs-usa',
    aId: 'india',
    bId: 'usa',
    category: 'giants',
    title: 'India vs USA True Size Map | RealMapSize',
    uniqueIntro:
      'India is home to more than four times the population of the United States yet occupies almost exactly one-third of US total area: 3,287,263 km² versus 9,833,517 km² (a 2.99× ratio). Dragged over the American Midwest, India spans from the Canadian border in Montana all the way down into the Gulf of Mexico.',
    distortionAngle:
      'Sitting near 21.8°N, India experiences only 16% Mercator area inflation, whereas the US mainland and Alaska inflate substantially more, making India appear deceptively compact on world wall charts.',
    travelContext:
      'Flying from Srinagar in northern Kashmir to Thiruvananthapuram in Kerala covers 3,214 km in about 4 hours 30 minutes, wider than the north-south span of the Lower 48.',
    overlayLat: 38.0,
    overlayLon: -96.0,
  },
  {
    slug: 'france-vs-texas',
    aId: 'france',
    bId: 'texas',
    category: 'us-states',
    title: 'France vs Texas True Size Map | RealMapSize',
    uniqueIntro:
      'Metropolitan France is Western Europe’s largest nation at 551,695 km², yet Texas still outperforms it by 26.1% at 695,662 km². When you overlay France onto Texas in our live stage, the entire French hexagon fits comfortably between Dallas, Houston, and El Paso with room left over for Switzerland and Belgium.',
    distortionAngle:
      'France’s centroid at 46.6°N causes a 2.12× Mercator area stretch versus 1.38× for Texas at 31.5°N, which tricks the eye into rating them as equal on standard maps.',
    travelContext:
      'High-speed TGV trains cross France from Lille to Marseille in about 4 hours 30 minutes (1,000 km), whereas crossing Texas by highway takes roughly 12 hours.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'alaska-vs-usa',
    aId: 'alaska',
    bId: 'usa',
    category: 'us-states',
    title: 'Alaska vs Lower 48 USA True Size | RealMapSize',
    uniqueIntro:
      'Inset boxes on US classroom maps shrink Alaska down to the size of Ohio, while standard Mercator maps blow it up to look almost as huge as the entire Lower 48. The verified reality sits cleanly in the middle: Alaska covers 1,723,337 km², representing 17.5% of total US area and more than one-fifth of the contiguous 48 states.',
    distortionAngle:
      'At 64.2°N centroid latitude, Mercator exaggerates Alaska by 5.27× (+427% area inflation). Dragging Alaska southward onto Kansas reveals its true span: from Minnesota to Texas and from Georgia to California’s border.',
    travelContext:
      'Even at true scale, flying from Ketchikan in Southeast Alaska to Utqiagvik on the Arctic coast takes over 4 hours across 2,100 km of rugged terrain.',
    overlayLat: 39.0,
    overlayLon: -98.0,
  },
  {
    slug: 'brazil-vs-usa',
    aId: 'brazil',
    bId: 'usa',
    category: 'giants',
    title: 'Brazil vs USA True Size Comparison | RealMapSize',
    uniqueIntro:
      'One of geography’s best trivia shocks: Brazil (8,515,767 km²) is 5.4% larger than the 48 contiguous United States (8,080,464 km²). Only when you include Alaska and Hawaii does total US area (9,833,517 km²) pull 15.5% ahead of Brazil.',
    distortionAngle:
      'Because Brazil centers at 14.2°S near the Equator, Mercator adds just 6% area distortion, compared with 68% across the US mainland and 427% across Alaska.',
    travelContext:
      'A flight from Manaus in the Amazon to Porto Alegre in southern Brazil takes nearly 5 hours (3,130 km), matching a transcontinental flight across America.',
    overlayLat: 39.5,
    overlayLon: -98.35,
  },
  {
    slug: 'indonesia-vs-usa',
    aId: 'indonesia',
    bId: 'usa',
    category: 'islands',
    title: 'Indonesia vs USA True Size & Width | RealMapSize',
    uniqueIntro:
      'While Indonesia’s 17,000+ islands add up to 1,904,569 km² of land (about 19.4% of total US area), its east-to-west width is breathtaking. Stretched from Sumatra to Papua, Indonesia spans 5,120 km—wider than the entire continental United States from Seattle to Miami by over 600 km.',
    distortionAngle:
      'Centered just 2.5° south of the Equator, Indonesia suffers virtually 0% Mercator inflation, so its archipelago looks deceptively modest beside northern continents.',
    travelContext:
      'Flying nonstop from Banda Aceh in western Sumatra to Jayapura in Papua takes more than 6 hours across three distinct time zones.',
    overlayLat: 39.0,
    overlayLon: -98.0,
  },
  {
    slug: 'russia-vs-africa',
    aId: 'russia',
    bId: 'africa',
    category: 'mercator-myths',
    title: 'Russia vs Africa True Size Map | RealMapSize',
    uniqueIntro:
      'On almost every classroom map, Russia looks like an unstoppable colossus towering above Africa. Yet Africa’s 30,370,000 km² is 77.6% larger (1.78×) than Russia’s 17,098,246 km². Drag Russia down onto the Equator and it shrinks dramatically, fitting across the Sahara with the entire southern half of Africa still uncovered.',
    distortionAngle:
      'At 61.5°N average latitude, Mercator inflates Russia by 4.39× (+339% area stretch), while equatorial Africa sits at 1.00× scale—creating a massive 4.4× visual illusion.',
    travelContext:
      'Both landmasses demand multi-leg flights: Moscow to Vladivostok takes 8 hours 30 minutes (6,400 km), while Cairo to Cape Town takes 9 hours 30 minutes (7,250 km).',
    overlayLat: 5.0,
    overlayLon: 20.0,
  },
  {
    slug: 'australia-vs-usa',
    aId: 'australia',
    bId: 'usa',
    category: 'giants',
    title: 'Australia vs USA True Size Map | RealMapSize',
    uniqueIntro:
      'Australia is often underestimated because it sits isolated in the southern ocean, yet at 7,692,024 km² it covers 95.2% of the 48 contiguous US states (and 78.2% of total US area including Alaska). Overlay Australia across North America and Perth touches Los Angeles while Brisbane reaches the Carolina coast.',
    distortionAngle:
      'Australia’s 25.3°S centroid gives it a modest 1.22× Mercator area factor, compared with 1.68× for the US mainland at 39.5°N, making America look 37% wider than true proportion.',
    travelContext:
      'Driving across the Nullarbor Plain from Perth to Sydney takes roughly 41 hours behind the wheel (3,930 km), rivaling New York to San Francisco.',
    overlayLat: 39.0,
    overlayLon: -98.0,
  },
  {
    slug: 'germany-vs-texas',
    aId: 'germany',
    bId: 'texas',
    category: 'us-states',
    title: 'Germany vs Texas True Size Map | RealMapSize',
    uniqueIntro:
      'Germany is Europe’s economic powerhouse with 84.5 million residents, yet physically it covers 357,588 km² compared with Texas’s 695,662 km². Texas is 1.95× larger (nearly double Germany’s footprint), meaning you could fit almost two Germanys inside the Lone Star State.',
    distortionAngle:
      'Germany sits at 51.2°N where Mercator stretches area by 2.55×, whereas Texas at 31.5°N stretches by 1.38×. Without latitude correction, Germany appears nearly 85% bigger relative to Texas than reality.',
    travelContext:
      'An ICE train crosses Germany from Hamburg to Munich in under 6 hours (775 km), roughly half the distance across Texas.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'italy-vs-california',
    aId: 'italy',
    bId: 'california',
    category: 'us-states',
    title: 'Italy vs California True Size Map | RealMapSize',
    uniqueIntro:
      'Italy and California share Mediterranean vineyards, coastal mountain ranges, and almost identical north-south lengths (1,185 km vs 1,240 km). In total land area, however, California (423,970 km²) is 40.7% larger (1.41×) than Italy (301,340 km²) because California is wider inland across the Central Valley and Mojave Desert.',
    distortionAngle:
      'Italy centers at 42.5°N (1.84× Mercator area) versus California at 37.2°N (1.58×), creating a mild 16% apparent size boost for Italy on flat maps.',
    travelContext:
      'Driving from Milan to Palermo covers ~1,450 km (about 15 hours including ferry), closely matching a Pacific Coast road trip from Crescent City to San Diego.',
    overlayLat: 37.2,
    overlayLon: -119.5,
  },
  {
    slug: 'south-korea-vs-uk',
    aId: 'south-korea',
    bId: 'uk',
    category: 'asia-americas',
    title: 'South Korea vs UK True Size Map | RealMapSize',
    uniqueIntro:
      'South Korea and the United Kingdom share comparable urban density and tech economies, yet the UK (243,610 km²) is 2.43× larger than South Korea (100,210 km²). Put differently, South Korea covers 41.1% of the UK’s land area—roughly equal to England without Scotland, Wales, or Northern Ireland.',
    distortionAngle:
      'Because the UK sits 18 degrees farther north (54.4°N vs 36.3°N), Mercator inflates the UK by 2.95× versus 1.54× for South Korea, making Britain look nearly 4.6× larger instead of 2.43×.',
    travelContext:
      'Seoul to Busan on the KTX bullet train takes just 2 hours 30 minutes (325 km), comparable to London to Manchester or York.',
    overlayLat: 54.4,
    overlayLon: -2.5,
  },
  {
    slug: 'mexico-vs-europe',
    aId: 'mexico',
    bId: 'europe',
    category: 'europe-vs-world',
    title: 'Mexico vs Europe True Size Map | RealMapSize',
    uniqueIntro:
      'Few map users realize how colossal Mexico is until they drag it over Europe. Covering 1,964,375 km² (758,449 sq mi), Mexico spans nearly one-fifth of mainland geographic Europe (10,180,000 km²) and stretches from southern England all the way past Athens to western Turkey.',
    distortionAngle:
      'At 23.6°N, Mexico gets just 19% Mercator area stretch, while Europe at 50.0°N gets 142% stretch—visually shrinking Mexico to half its true proportion next to European countries.',
    travelContext:
      'Flying from Tijuana to Cancún takes nearly 4 hours 45 minutes (3,200 km), longer than flying from London to Istanbul.',
    overlayLat: 47.0,
    overlayLon: 12.0,
  },
  {
    slug: 'greenland-vs-australia',
    aId: 'greenland',
    bId: 'australia',
    category: 'mercator-myths',
    title: 'Greenland vs Australia True Size | RealMapSize',
    uniqueIntro:
      'Standard wall maps make Greenland appear twice the size of Australia, yet Australia (7,692,024 km²) is actually 3.55× larger than Greenland (2,166,086 km²). That is why geographers classify Australia as a continent and Greenland as the world’s largest island.',
    distortionAngle:
      'Greenland’s 10.1× Mercator area inflation at 71.7°N versus Australia’s 1.22× factor at 25.3°S creates an extraordinary 8.3× visual distortion flip.',
    travelContext:
      'You could place three Greenlands across the Australian Outback from Perth to Brisbane and still have over 1.1 million km² left over.',
    overlayLat: -25.3,
    overlayLon: 133.8,
  },
  {
    slug: 'greenland-vs-brazil',
    aId: 'greenland',
    bId: 'brazil',
    category: 'mercator-myths',
    title: 'Greenland vs Brazil True Size Map | RealMapSize',
    uniqueIntro:
      'On a Mercator projection, Greenland looks significantly bigger than Brazil. Drag Greenland south over the Amazon basin and the illusion collapses immediately: Brazil (8,515,767 km²) is 3.93× larger than Greenland (2,166,086 km²).',
    distortionAngle:
      'Greenland inflates 10.1× at 71.7°N while Brazil inflates only 1.06× at 14.2°S—a 9.5× distortion multiplier between the two outlines.',
    travelContext:
      'Nearly four Greenlands fit inside Brazil’s borders, with Brazil spanning 4,395 km north to south across five major climate zones.',
    overlayLat: -14.2,
    overlayLon: -51.9,
  },
  {
    slug: 'greenland-vs-india',
    aId: 'greenland',
    bId: 'india',
    category: 'mercator-myths',
    title: 'Greenland vs India True Size Map | RealMapSize',
    uniqueIntro:
      'Most students guess Greenland is triple the size of India based on classroom wall maps. In reality, India (3,287,263 km²) is 51.8% larger (1.52×) than Greenland (2,166,086 km²), despite holding 25,000 times as many people.',
    distortionAngle:
      'Greenland’s 10.1× Mercator area boost versus India’s 1.16× factor at 21.8°N produces an 8.7× visual exaggeration in Greenland’s favor.',
    travelContext:
      'Drag Greenland over New Delhi and its southern tip barely reaches Hyderabad while India’s southern peninsula extends another 1,100 km toward Sri Lanka.',
    overlayLat: 21.8,
    overlayLon: 79.0,
  },
  {
    slug: 'greenland-vs-mexico',
    aId: 'greenland',
    bId: 'mexico',
    category: 'mercator-myths',
    title: 'Greenland vs Mexico True Size Map | RealMapSize',
    uniqueIntro:
      'Greenland (2,166,086 km²) and Mexico (1,964,375 km²) are almost identical twins in real area—Greenland is only 10.3% larger. Yet on any standard Mercator world map, Greenland looks more than eight times bigger than Mexico.',
    distortionAngle:
      'At 71.7°N versus 23.6°N, Greenland experiences 10.1× area inflation compared with Mexico’s 1.19×, warping a 1.10× reality into a 9.3× visual myth.',
    travelContext:
      'Both territories run roughly 2,000–2,700 km end to end, equivalent to a 4-hour commercial jet flight.',
    overlayLat: 23.6,
    overlayLon: -102.5,
  },
  {
    slug: 'russia-vs-usa',
    aId: 'russia',
    bId: 'usa',
    category: 'giants',
    title: 'Russia vs USA True Size Comparison | RealMapSize',
    uniqueIntro:
      'Russia is the largest country on Earth at 17,098,246 km², making it 73.9% larger (1.74×) than the United States (9,833,517 km² including Alaska). While Mercator makes Russia appear three to four times America’s size, dragging Russia south onto North America reveals its honest 1.74× advantage.',
    distortionAngle:
      'Russia’s 61.5°N centroid produces 4.39× area stretch versus 1.68× for the US mainland, more than doubling Russia’s apparent lead on wall maps.',
    travelContext:
      'Russia spans 11 time zones (9,000 km east-west), roughly twice the 4,510 km width of the contiguous United States.',
    overlayLat: 39.5,
    overlayLon: -98.35,
  },
  {
    slug: 'russia-vs-canada',
    aId: 'russia',
    bId: 'canada',
    category: 'giants',
    title: 'Russia vs Canada True Size Map | RealMapSize',
    uniqueIntro:
      'The world’s two largest nations both hug the Arctic Circle. Russia covers 17,098,246 km² and Canada covers 9,984,670 km², giving Russia a 71.2% (1.71×) true-area lead. Because both sit at high northern latitudes, their relative distortion is smaller than Russia versus equatorial nations.',
    distortionAngle:
      'Russia (61.5°N, 4.39× area stretch) still inflates 37% more than Canada (56.1°N, 3.22× area stretch) on Mercator maps, exaggerating Russia’s edge.',
    travelContext:
      'Crossing Canada by rail from Toronto to Vancouver takes 4 days (4,466 km); the Trans-Siberian Railway from Moscow to Vladivostok takes 6 to 7 days (9,289 km).',
    overlayLat: 56.1,
    overlayLon: -106.3,
  },
  {
    slug: 'canada-vs-usa',
    aId: 'canada',
    bId: 'usa',
    category: 'giants',
    title: 'Canada vs USA True Size Comparison | RealMapSize',
    uniqueIntro:
      'Canada (9,984,670 km²) and the United States (9,833,517 km²) are virtually tied in total area—Canada leads by just 1.54% (151,153 km²), roughly the size of Illinois. Yet because Canada extends deep into the Arctic archipelago, flat maps routinely make Canada appear 50% to 80% larger than the US.',
    distortionAngle:
      'Canada’s 56.1°N center triggers 3.22× Mercator area inflation versus 1.68× for the US mainland at 39.5°N, inflating Canada’s apparent silhouette by nearly double.',
    travelContext:
      'A direct flight from Halifax to Vancouver runs about 6 hours 30 minutes (4,430 km), matching Boston to Los Angeles.',
    overlayLat: 39.5,
    overlayLon: -98.35,
  },
  {
    slug: 'canada-vs-china',
    aId: 'canada',
    bId: 'china',
    category: 'giants',
    title: 'Canada vs China True Size Map | RealMapSize',
    uniqueIntro:
      'Canada (9,984,670 km²) edges out China (9,596,961 km²) by just 4.0% in total area (including Canada’s vast inland lakes), whereas China actually holds slightly more dry land area. On a Mercator map, however, Canada looks more than double China’s size.',
    distortionAngle:
      'Canada’s 3.22× area stretch at 56.1°N versus China’s 1.52× at 35.8°N exaggerates Canada by 112% relative to China.',
    travelContext:
      'Drag Canada south over East Asia and Vancouver sits near western Xinjiang while Newfoundland extends over the Yellow Sea.',
    overlayLat: 35.8,
    overlayLon: 104.2,
  },
  {
    slug: 'uk-vs-california',
    aId: 'uk',
    bId: 'california',
    category: 'us-states',
    title: 'UK vs California True Size Map | RealMapSize',
    uniqueIntro:
      'California covers 423,970 km² while the entire United Kingdom (England, Scotland, Wales, and Northern Ireland) totals 243,610 km². California is 74.0% larger (1.74×), meaning Great Britain fits neatly inside California’s borders with space left for a second Scotland.',
    distortionAngle:
      'At 54.4°N, the UK inflates 2.95× in Mercator area compared with California’s 1.58× at 37.2°N—an 87% visual boost that makes them appear nearly equal on flat maps.',
    travelContext:
      'Driving from San Diego to the Oregon border takes around 13 hours (1,240 km), noticeably longer than Land’s End to John o’ Groats.',
    overlayLat: 37.2,
    overlayLon: -119.5,
  },
  {
    slug: 'uk-vs-texas',
    aId: 'uk',
    bId: 'texas',
    category: 'us-states',
    title: 'UK vs Texas True Size Map | RealMapSize',
    uniqueIntro:
      'Texas (695,662 km²) is 2.86× larger than the United Kingdom (243,610 km²). Nearly three United Kingdoms fit inside Texas, even though the UK has more than double Texas’s population (68.4M vs 30.9M).',
    distortionAngle:
      'The UK’s high 54.4°N latitude gives it 2.95× Mercator area inflation versus Texas’s 1.38×—making Britain appear more than twice as big next to Texas as it truly is.',
    travelContext:
      'Overlay Great Britain on Texas and London sits in Houston while Edinburgh barely reaches the Oklahoma Red River border.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'uk-vs-new-zealand',
    aId: 'uk',
    bId: 'new-zealand',
    category: 'islands',
    title: 'UK vs New Zealand True Size Map | RealMapSize',
    uniqueIntro:
      'New Zealand (268,021 km²) is 10.0% larger than the United Kingdom (243,610 km²), yet many European maps make New Zealand look noticeably smaller because it sits closer to the Equator in the Southern Hemisphere.',
    distortionAngle:
      'The UK sits at 54.4°N (2.95× Mercator area) while New Zealand centers at 41.5°S (1.78×), inflating the UK by 66% relative to New Zealand.',
    travelContext:
      'New Zealand stretches 1,600 km from Cape Reinga to Bluff—65% longer north-to-south than Great Britain.',
    overlayLat: 54.4,
    overlayLon: -2.5,
  },
  {
    slug: 'japan-vs-italy',
    aId: 'japan',
    bId: 'italy',
    category: 'islands',
    title: 'Japan vs Italy True Size Comparison | RealMapSize',
    uniqueIntro:
      'Japan (377,975 km²) and Italy (301,340 km²) are mountainous coastal nations with long north-south corridors, yet Japan is 25.4% larger in area and twice as long from end to end (2,400 km vs 1,185 km).',
    distortionAngle:
      'Italy sits 6.3 degrees farther north (42.5°N vs 36.2°N), giving Italy a 19% Mercator visual advantage that hides Japan’s true size lead.',
    travelContext:
      'Overlay Japan onto the Mediterranean and Hokkaido touches Austria while Kyushu reaches past Sicily toward North Africa.',
    overlayLat: 42.5,
    overlayLon: 12.6,
  },
  {
    slug: 'japan-vs-germany',
    aId: 'japan',
    bId: 'germany',
    category: 'asia-americas',
    title: 'Japan vs Germany True Size Map | RealMapSize',
    uniqueIntro:
      'Japan (377,975 km²) is 5.7% larger than Germany (357,588 km²), reversing the common assumption that continental Germany dwarfs island Japan. Because Japan curves gracefully across 15 degrees of latitude, its footprint feels much wider once laid directly over Central Europe.',
    distortionAngle:
      'Germany at 51.2°N inflates 2.55× in area versus Japan’s 1.54× at 36.2°N—making Germany look 65% bigger than Japan on standard web maps.',
    travelContext:
      'Dragging Japan over Berlin stretches Hokkaido into Sweden while Kyushu extends down into northern Italy.',
    overlayLat: 51.2,
    overlayLon: 10.4,
  },
  {
    slug: 'japan-vs-usa',
    aId: 'japan',
    bId: 'usa',
    category: 'asia-americas',
    title: 'Japan vs USA True Size Map | RealMapSize',
    uniqueIntro:
      'The United States (9,833,517 km²) is 26.0× larger than Japan (377,975 km²) in total area, yet Japan’s length shocks nearly everyone who overlays it on the US East Coast. From northern Hokkaido to southern Kyushu, Japan stretches from Maine all the way down to northern Florida.',
    distortionAngle:
      'Both Japan (36.2°N) and the continental US (39.5°N) sit in comparable mid-latitudes, so dragging Japan across New York and Washington gives an instant, low-distortion sense of scale.',
    travelContext:
      'That 2,400 km coastal sweep explains why Hokkaido sees heavy subarctic winters while Okinawa enjoys subtropical beaches.',
    overlayLat: 37.5,
    overlayLon: -77.0,
  },
  {
    slug: 'texas-vs-alaska',
    aId: 'texas',
    bId: 'alaska',
    category: 'us-states',
    title: 'Texas vs Alaska True Size Map | RealMapSize',
    uniqueIntro:
      'Alaskans love reminding Texans that if you cut Alaska in half, Texas would become the third-largest state. The verified math backs them up: Alaska covers 1,723,337 km² versus Texas’s 695,662 km², making Alaska 2.48× larger.',
    distortionAngle:
      'Mercator exaggerates Alaska even further: at 64.2°N (5.27× area) versus Texas at 31.5°N (1.38×), flat maps make Alaska look almost 9.5× bigger than Texas instead of 2.48×.',
    travelContext:
      'Despite being 2.48× larger, Alaska has only 736,000 residents compared with Texas’s 30.9 million—a 42× population gap.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'texas-vs-california',
    aId: 'texas',
    bId: 'california',
    category: 'us-states',
    title: 'Texas vs California True Size Map | RealMapSize',
    uniqueIntro:
      'America’s two most populous states differ substantially in area: Texas covers 695,662 km² compared with California’s 423,970 km², making Texas 64.1% larger (1.64×). Yet their north-south lengths are nearly identical (1,289 km vs 1,240 km); Texas wins on east-west breadth.',
    distortionAngle:
      'Because California centers 5.7 degrees farther north (37.2°N vs 31.5°N), Mercator gives California a modest 14% area boost relative to Texas.',
    travelContext:
      'Both states take roughly 12 to 13 hours to cross along their longest interstate corridors.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'texas-vs-ukraine',
    aId: 'texas',
    bId: 'ukraine',
    category: 'us-states',
    title: 'Texas vs Ukraine True Size Map | RealMapSize',
    uniqueIntro:
      'Ukraine is the largest country wholly within Europe at 603,550 km², yet Texas (695,662 km²) still surpasses it by 15.3%. Dragging Texas over Kyiv covers Ukraine from Lviv to Donetsk and extends into neighboring Poland and Romania.',
    distortionAngle:
      'Ukraine sits at 48.4°N (2.27× Mercator area) compared with Texas at 31.5°N (1.38×), giving Ukraine a 65% projection inflation advantage on world maps.',
    travelContext:
      'East-to-west breadth is nearly identical: Ukraine stretches 1,316 km while Texas spans 1,244 km.',
    overlayLat: 48.4,
    overlayLon: 31.2,
  },
  {
    slug: 'texas-vs-spain',
    aId: 'texas',
    bId: 'spain',
    category: 'us-states',
    title: 'Texas vs Spain True Size Comparison | RealMapSize',
    uniqueIntro:
      'Spain covers 505,992 km² across the Iberian Peninsula, making Texas (695,662 km²) 37.5% larger (1.37×). Overlaid on Madrid, Texas covers all of mainland Spain, Portugal, and reaches across the Pyrenees into southern France.',
    distortionAngle:
      'Spain’s 40.2°N latitude adds 1.71× Mercator area stretch versus Texas’s 1.38×, giving Spain a subtle 24% visual boost.',
    travelContext:
      'Madrid to Barcelona takes 2 hours 30 minutes by AVE high-speed rail (620 km), about half the road width of Texas.',
    overlayLat: 40.2,
    overlayLon: -3.7,
  },
  {
    slug: 'california-vs-france',
    aId: 'california',
    bId: 'france',
    category: 'us-states',
    title: 'California vs France True Size Map | RealMapSize',
    uniqueIntro:
      'France (551,695 km²) is 30.1% larger than California (423,970 km²), yet California stretches 270 km longer north to south (1,240 km vs 970 km). Overlay California on Paris and its coast runs from the English Channel well past Marseille into the Mediterranean.',
    distortionAngle:
      'France’s 46.6°N centroid inflates it by 2.12× on Mercator charts versus California’s 1.58×, visually widening the real 30% gap to over 74%.',
    travelContext:
      'Both regions feature world-famous wine valleys and alpine ski resorts within a 3-hour drive of major coastal cities.',
    overlayLat: 46.6,
    overlayLon: 2.2,
  },
  {
    slug: 'california-vs-germany',
    aId: 'california',
    bId: 'germany',
    category: 'us-states',
    title: 'California vs Germany True Size Map | RealMapSize',
    uniqueIntro:
      'California (423,970 km²) is 18.6% larger than Germany (357,588 km²), yet standard Mercator maps make Germany look noticeably wider. Drag California onto Frankfurt and it extends from Denmark down into northern Italy.',
    distortionAngle:
      'Germany at 51.2°N receives 2.55× Mercator area inflation versus California’s 1.58×—a 61% distortion shift that reverses which one appears bigger.',
    travelContext:
      'Despite being smaller in land area, Germany holds 84.5 million people compared with California’s 39.1 million (2.16× population density).',
    overlayLat: 51.2,
    overlayLon: 10.4,
  },
  {
    slug: 'california-vs-spain',
    aId: 'california',
    bId: 'spain',
    category: 'us-states',
    title: 'California vs Spain True Size Map | RealMapSize',
    uniqueIntro:
      'Spain (505,992 km²) is 19.3% larger than California (423,970 km²), and because both share a warm mid-latitude belt (40.2°N vs 37.2°N), their climate zones and Mercator scale align closely.',
    distortionAngle:
      'With just three degrees separating their centroids, relative Mercator distortion between Spain and California stays under 9%—rare accuracy on a flat world map.',
    travelContext:
      'San Francisco (37.8°N) sits at nearly the exact latitude of Seville and Lisbon, while Los Angeles aligns with southern Andalusia.',
    overlayLat: 40.2,
    overlayLon: -3.7,
  },
  {
    slug: 'alaska-vs-europe',
    aId: 'alaska',
    bId: 'europe',
    category: 'us-states',
    title: 'Alaska vs Europe True Size Overlay | RealMapSize',
    uniqueIntro:
      'Alaska covers 1,723,337 km², which equals 40.7% of the entire 27-nation European Union and 16.9% of all geographic Europe (10,180,000 km²). Drag Alaska onto Western Europe and its panhandle stretches from France across Germany, Poland, and Ukraine.',
    distortionAngle:
      'At 64.2°N, Mercator inflates Alaska 5.27× in area compared with 2.42× for Europe at 50°N—meaning Alaska shrinks by more than half visually the moment you slide it onto Germany.',
    travelContext:
      'Alaska alone matches the combined land area of France, Spain, Germany, and Italy.',
    overlayLat: 49.0,
    overlayLon: 12.0,
  },
  {
    slug: 'alaska-vs-australia',
    aId: 'alaska',
    bId: 'australia',
    category: 'us-states',
    title: 'Alaska vs Australia True Size Map | RealMapSize',
    uniqueIntro:
      'On a Mercator globe, Alaska looks nearly as large as Australia. Pull Alaska down to 25°S and the true scale clicks into focus: Australia (7,692,024 km²) is 4.46× larger than Alaska (1,723,337 km²).',
    distortionAngle:
      'Alaska’s 5.27× Mercator inflation versus Australia’s 1.22× creates a 4.3× distortion gap—almost completely erasing Australia’s real 4.46× size lead on flat maps.',
    travelContext:
      'Western Australia alone (2.53 million km²) is 47% larger than the entire state of Alaska.',
    overlayLat: -25.3,
    overlayLon: 133.8,
  },
  {
    slug: 'india-vs-europe',
    aId: 'india',
    bId: 'europe',
    category: 'europe-vs-world',
    title: 'India vs Europe True Size Comparison | RealMapSize',
    uniqueIntro:
      'India’s 3,287,263 km² covers nearly a third of geographic Europe (10,180,000 km²) and roughly 78% of the European Union. Drag India north over Berlin and Kashmir reaches Scandinavia while Kerala drops past Greece.',
    distortionAngle:
      'Europe at 50.0°N inflates 2.42× compared with India’s 1.16× at 21.8°N—visually doubling Europe’s size relative to the Indian subcontinent.',
    travelContext:
      'India’s north-to-south span (3,214 km) matches flying from Stockholm to Cairo in roughly 4 hours 30 minutes.',
    overlayLat: 48.0,
    overlayLon: 14.0,
  },
  {
    slug: 'china-vs-africa',
    aId: 'china',
    bId: 'africa',
    category: 'giants',
    title: 'China vs Africa True Size Map | RealMapSize',
    uniqueIntro:
      'China is a continental giant at 9,596,961 km², yet Africa (30,370,000 km²) is 3.16× larger—meaning more than three Chinas fit inside Africa’s coastline with room left over for Japan and the UK.',
    distortionAngle:
      'China’s 35.8°N center adds 52% Mercator area stretch compared with Africa’s near-zero equatorial inflation, subtly shrinking Africa’s visual lead.',
    travelContext:
      'Both China and Africa house roughly 1.41B to 1.49B residents as of 2026, though Africa spreads its population across triple the land area.',
    overlayLat: 5.0,
    overlayLon: 20.0,
  },
  {
    slug: 'brazil-vs-australia',
    aId: 'brazil',
    bId: 'australia',
    category: 'giants',
    title: 'Brazil vs Australia True Size Map | RealMapSize',
    uniqueIntro:
      'The two Southern Hemisphere titans sit remarkably close in size: Brazil covers 8,515,767 km² while Australia covers 7,692,024 km², giving Brazil a 10.7% edge (823,743 km², roughly the size of Turkey).',
    distortionAngle:
      'Because Australia sits farther from the Equator (25.3°S vs 14.2°S), Mercator stretches Australia 15% more than Brazil, making them look almost identical on standard maps.',
    travelContext:
      'Brazil supports 211 million people versus Australia’s 27 million—nearly 8× the population on just 11% more land.',
    overlayLat: -25.3,
    overlayLon: 133.8,
  },
  {
    slug: 'madagascar-vs-france',
    aId: 'madagascar',
    bId: 'france',
    category: 'islands',
    title: 'Madagascar vs France True Size Map | RealMapSize',
    uniqueIntro:
      'Many map readers assume Madagascar is a modest offshore island, yet at 587,041 km² it is actually 6.4% larger than metropolitan France (551,695 km²). Drag Madagascar onto Paris and its northern tip touches Scotland while its southern coast reaches Spain.',
    distortionAngle:
      'France at 46.6°N inflates 2.12× in area versus Madagascar’s 1.12× at 18.8°S—a 90% Mercator illusion that makes France appear almost twice as big.',
    travelContext:
      'Madagascar stretches 1,580 km north to south, over 60% longer than France’s 970 km span.',
    overlayLat: 46.6,
    overlayLon: 2.2,
  },
  {
    slug: 'madagascar-vs-california',
    aId: 'madagascar',
    bId: 'california',
    category: 'islands',
    title: 'Madagascar vs California True Size | RealMapSize',
    uniqueIntro:
      'Madagascar (587,041 km²) is 38.5% larger (1.38×) than California (423,970 km²), even though California looks larger on most flat world maps. Overlaid on the US West Coast, Madagascar stretches from Seattle past San Diego.',
    distortionAngle:
      'California at 37.2°N gets 1.58× Mercator area inflation versus Madagascar’s 1.12× at 18.8°S, hiding Madagascar’s true 38.5% area advantage.',
    travelContext:
      'At 1,580 km long, driving Madagascar’s backbone highway requires multiple days across tropical highlands and dry western plains.',
    overlayLat: 37.2,
    overlayLon: -119.5,
  },
  {
    slug: 'iceland-vs-uk',
    aId: 'iceland',
    bId: 'uk',
    category: 'islands',
    title: 'Iceland vs UK True Size Comparison | RealMapSize',
    uniqueIntro:
      'On North Atlantic maps, Iceland often looks half or two-thirds the size of Great Britain. In real land area, the United Kingdom (243,610 km²) is 2.37× larger than Iceland (103,000 km²).',
    distortionAngle:
      'Iceland’s sub-Arctic 64.9°N latitude triggers a massive 5.55× Mercator area stretch versus the UK’s 2.95× at 54.4°N—inflating Iceland by 88% relative to Britain.',
    travelContext:
      'Iceland’s famous Ring Road circles the entire island in 1,322 km (about 16 hours of driving), slightly shorter than a round-trip from London to Edinburgh.',
    overlayLat: 54.4,
    overlayLon: -2.5,
  },
  {
    slug: 'sweden-vs-california',
    aId: 'sweden',
    bId: 'california',
    category: 'europe-vs-world',
    title: 'Sweden vs California True Size Map | RealMapSize',
    uniqueIntro:
      'Sweden (450,295 km²) is 6.2% larger than California (423,970 km²), making them close matches in real area. Yet on Mercator maps, Sweden looks almost triple California’s size because Scandinavia hugs the Arctic Circle.',
    distortionAngle:
      'At 62.0°N, Mercator inflates Sweden by 4.54× (+354% area) compared with California’s 1.58× at 37.2°N—a 2.87× distortion gap.',
    travelContext:
      'Sweden stretches 1,572 km from Malmö to Kiruna, roughly 330 km longer than California’s coast.',
    overlayLat: 37.2,
    overlayLon: -119.5,
  },
  {
    slug: 'norway-vs-japan',
    aId: 'norway',
    bId: 'japan',
    category: 'europe-vs-world',
    title: 'Norway vs Japan True Size Comparison | RealMapSize',
    uniqueIntro:
      'Norway (385,207 km²) and Japan (377,975 km²) are almost exact matches in land area—Norway leads by just 1.9%—yet Mercator maps make Norway look wildly bloated compared with Japan.',
    distortionAngle:
      'Norway’s 64.5°N centroid causes 5.39× area stretch versus Japan’s 1.54× at 36.2°N, making Norway appear 3.5× larger when they are practically identical.',
    travelContext:
      'Despite nearly equal land area, Japan houses 123.7 million residents compared with Norway’s 5.56 million (a 22× population ratio).',
    overlayLat: 36.2,
    overlayLon: 138.3,
  },
  {
    slug: 'dr-congo-vs-europe',
    aId: 'dr-congo',
    bId: 'europe',
    category: 'mercator-myths',
    title: 'DR Congo vs Europe True Size Map | RealMapSize',
    uniqueIntro:
      'The Democratic Republic of the Congo covers an astonishing 2,344,858 km²—larger than Greenland and equivalent to France, Spain, Germany, Italy, and the UK combined. Drag DR Congo onto Paris and its borders stretch from London to Kyiv and from Copenhagen down to Rome.',
    distortionAngle:
      'Centered at 4.0°S right along the Equator, DR Congo gets under 1% Mercator area stretch while Europe at 50°N gets 142% stretch—hiding one of Africa’s true giants.',
    travelContext:
      'Flying from Kinshasa in the west to Lubumbashi in the southeast takes over 2 hours 30 minutes across 1,560 km of Congo Basin rainforest and savanna.',
    overlayLat: 48.5,
    overlayLon: 11.0,
  },
  {
    slug: 'saudi-arabia-vs-mexico',
    aId: 'saudi-arabia',
    bId: 'mexico',
    category: 'asia-americas',
    title: 'Saudi Arabia vs Mexico True Size | RealMapSize',
    uniqueIntro:
      'Saudi Arabia (2,149,690 km²) and Mexico (1,964,375 km²) sit at the exact same subtropical latitude (23.9°N vs 23.6°N) and differ by only 9.4% in land area. Both are also nearly identical in true size to Greenland.',
    distortionAngle:
      'Because both territories straddle the Tropic of Cancer at ~24°N, Mercator distorts them identically (1.19× area), giving an unbiased direct comparison.',
    travelContext:
      'Saudi Arabia spans 2,100 km across the Arabian Peninsula while Mexico stretches 2,900 km from Tijuana to the Yucatán.',
    overlayLat: 23.6,
    overlayLon: -102.5,
  },
  {
    slug: 'chile-vs-europe',
    aId: 'chile',
    bId: 'europe',
    category: 'europe-vs-world',
    title: 'Chile vs Europe True Size & Length | RealMapSize',
    uniqueIntro:
      'Chile covers 756,102 km² (slightly larger than Texas or Turkey), but its 4,270 km ribbon length is unmatched. Dragged vertically over Europe, Chile reaches from northern Norway past Germany and Italy all the way across the Mediterranean into the Algerian Sahara.',
    distortionAngle:
      'Chile’s 35.7°S centroid undergoes 1.52× Mercator area stretch, while its southern Patagonian tip at 55°S stretches much more—which our per-vertex drag math corrects smoothly.',
    travelContext:
      'Flying from Arica on the Peruvian border to Punta Arenas near Antarctica takes over 5 hours 30 minutes nonstop, yet Chile averages just 177 km wide.',
    overlayLat: 50.0,
    overlayLon: 12.0,
  },
  {
    slug: 'egypt-vs-texas',
    aId: 'egypt',
    bId: 'texas',
    category: 'us-states',
    title: 'Egypt vs Texas True Size Comparison | RealMapSize',
    uniqueIntro:
      'Egypt spans 1,002,450 km² across Northeast Africa and the Sinai Peninsula, making it 44.1% larger (1.44×) than Texas (695,662 km²). Although more than 95% of Egypt’s 114.5 million residents live along the Nile valley and delta, the nation’s full desert polygon easily covers Texas plus Oklahoma and Louisiana.',
    distortionAngle:
      'Sitting near 26.8°N versus Texas at 31.5°N, Egypt receives 1.26× Mercator area stretch against Texas’s 1.38×, giving Texas a slight 10% visual boost on flat maps.',
    travelContext:
      'Driving from Alexandria on the Mediterranean down to Aswan near Lake Nasser covers roughly 1,100 km—comparable to crossing Texas from El Paso to Houston.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'south-africa-vs-europe',
    aId: 'south-africa',
    bId: 'europe',
    category: 'europe-vs-world',
    title: 'South Africa vs Europe True Size Map | RealMapSize',
    uniqueIntro:
      'South Africa covers 1,221,037 km² at the southern tip of the African continent—larger than France, Germany, and Italy combined, and equal to 12.0% of all geographic Europe (10,180,000 km²). Overlaid on Central Europe, South Africa reaches from northern Belgium down past Rome and from Bordeaux to Budapest.',
    distortionAngle:
      'South Africa’s 29.0°S centroid inflates by just 1.31× on Web Mercator compared with Europe’s 2.42× at 50.0°N, shrinking South Africa’s visual footprint by nearly half.',
    travelContext:
      'A road trip from Cape Town to Johannesburg covers 1,400 km (about 14 hours of highway driving), matching London to Milan.',
    overlayLat: 47.0,
    overlayLon: 10.0,
  },
  {
    slug: 'argentina-vs-india',
    aId: 'argentina',
    bId: 'india',
    category: 'giants',
    title: 'Argentina vs India True Size Map | RealMapSize',
    uniqueIntro:
      'Argentina (2,780,400 km²) and India (3,287,263 km²) rank #8 and #7 among the world’s largest nations, separated by just 18.2% in total land area. Despite sitting in the same continental size tier, India supports 1.44 billion people compared with Argentina’s 46.7 million—a 31× population density gulf.',
    distortionAngle:
      'Argentina extends deep into southern Patagonia around 38.4°S (1.63× Mercator area stretch) while India sits closer to the Equator at 21.8°N (1.16×), inflating Argentina by 41% relative to India.',
    travelContext:
      'Flying from Jujuy in northern Argentina to Ushuaia in Tierra del Fuego covers 3,694 km—even longer north-to-south than Kashmir to Kerala.',
    overlayLat: 21.8,
    overlayLon: 79.0,
  },
  {
    slug: 'poland-vs-italy',
    aId: 'poland',
    bId: 'italy',
    category: 'europe-vs-world',
    title: 'Poland vs Italy True Size Comparison | RealMapSize',
    uniqueIntro:
      'Many map readers assume Italy’s long Mediterranean peninsula is larger than compact Poland, yet Poland (312,696 km²) actually edges out Italy (301,340 km²) by 3.8% in land area. Italy stretches nearly twice as far north-to-south (1,185 km vs 649 km), while Poland’s square inland basin packs more continuous landmass.',
    distortionAngle:
      'Because Poland sits nearly 10 degrees farther north (52.1°N vs 42.5°N), Web Mercator inflates Poland by 2.65× versus Italy’s 1.84×—making Poland look 44% larger instead of nearly tied.',
    travelContext:
      'Rail travel from Gdańsk on the Baltic to Kraków takes about 5 hours 30 minutes (590 km), roughly half the length of Italy’s Milan-to-Palermo corridor.',
    overlayLat: 42.5,
    overlayLon: 12.6,
  },
  {
    slug: 'turkey-vs-texas',
    aId: 'turkey',
    bId: 'texas',
    category: 'us-states',
    title: 'Turkey vs Texas True Size Map | RealMapSize',
    uniqueIntro:
      'Bridging Eastern Europe and Western Asia, Turkey spans 783,562 km²—12.6% larger (1.13×) than Texas (695,662 km²). Drag Turkey over the American South and Istanbul touches New Mexico while eastern Van extends past Louisiana into Mississippi.',
    distortionAngle:
      'Turkey’s 39.0°N latitude brings 1.66× Mercator area inflation versus 1.38× for Texas at 31.5°N, adding a modest 20% apparent boost to Turkey on flat maps.',
    travelContext:
      'Anatolia runs 1,650 km from the Aegean Sea to the Iranian border, about 400 km wider east-to-west than Texas.',
    overlayLat: 31.5,
    overlayLon: -99.3,
  },
  {
    slug: 'nigeria-vs-france',
    aId: 'nigeria',
    bId: 'france',
    category: 'mercator-myths',
    title: 'Nigeria vs France True Size Map | RealMapSize',
    uniqueIntro:
      'On standard classroom maps, France and Nigeria look roughly comparable in footprint. In verified 2026 UN data, Nigeria (923,768 km²) is 67.4% larger (1.67×) than metropolitan France (551,695 km²), covering an area equivalent to France plus Germany combined.',
    distortionAngle:
      'Centered just 9.1° north of the Equator, Nigeria receives only 3% Mercator area inflation whereas France at 46.6°N inflates by 112%—nearly erasing Nigeria’s massive real lead.',
    travelContext:
      'Nigeria houses 229 million residents across 36 states, more than triple France’s 68.4 million population.',
    overlayLat: 46.6,
    overlayLon: 2.2,
  },
  {
    slug: 'kenya-vs-france',
    aId: 'kenya',
    bId: 'france',
    category: 'mercator-myths',
    title: 'Kenya vs France True Size Map | RealMapSize',
    uniqueIntro:
      'Because Kenya straddles the Equator directly at 0.2°N, flat wall maps shrink it dramatically beside Western Europe. Yet Kenya (580,367 km²) is 5.2% larger than metropolitan France (551,695 km²) and more than double the United Kingdom.',
    distortionAngle:
      'Kenya has virtually 0% Mercator inflation (1.00×) while France inflates 2.12× at 46.6°N, creating a 2.12× visual illusion that makes France appear twice Kenya’s size.',
    travelContext:
      'Both nations measure around 1,000 km north-to-south; traveling from Mombasa on the Indian Ocean to Lake Turkana spans 1,030 km across Rift Valley highlands.',
    overlayLat: 46.6,
    overlayLon: 2.2,
  },
  {
    slug: 'vietnam-vs-germany',
    aId: 'vietnam',
    bId: 'germany',
    category: 'asia-americas',
    title: 'Vietnam vs Germany True Size Map | RealMapSize',
    uniqueIntro:
      'Vietnam (331,212 km²) covers 92.6% of Germany’s land area (357,588 km²), yet stretches nearly twice as far from north to south (1,650 km vs 876 km). Drag Vietnam onto Berlin and Hanoi sits in southern Denmark while Ho Chi Minh City reaches southern Italy.',
    distortionAngle:
      'Germany at 51.2°N suffers 2.55× Mercator area inflation versus Vietnam’s 1.08× at 16.0°N—making Germany look 2.5× bigger instead of just 8% larger.',
    travelContext:
      'The Reunification Express train from Hanoi to Ho Chi Minh City takes roughly 32 hours across 1,726 km of coastal plains and mountain passes.',
    overlayLat: 51.2,
    overlayLon: 10.4,
  },
  {
    slug: 'thailand-vs-spain',
    aId: 'thailand',
    bId: 'spain',
    category: 'asia-americas',
    title: 'Thailand vs Spain True Size Map | RealMapSize',
    uniqueIntro:
      'Thailand (513,120 km²) and Spain (505,992 km²) are near-exact area twins—Thailand leads by just 1.4% (7,128 km²)—yet flat world maps consistently depict Spain as far larger due to its higher northern latitude.',
    distortionAngle:
      'Spain sits at 40.2°N (1.71× Mercator area stretch) against Thailand at 15.1°N (1.07×), giving Spain a 60% visual enlargement despite being slightly smaller.',
    travelContext:
      'Thailand runs 1,620 km from Chiang Rai down the Malay Peninsula to Hat Yai, nearly double Spain’s 850 km north-to-south breadth.',
    overlayLat: 40.2,
    overlayLon: -3.7,
  },
  {
    slug: 'philippines-vs-uk',
    aId: 'philippines',
    bId: 'uk',
    category: 'islands',
    title: 'Philippines vs UK True Size Map | RealMapSize',
    uniqueIntro:
      'Spread across more than 7,600 islands, the Philippines totals 300,000 km² of land—23.1% larger (1.23×) than the United Kingdom (243,610 km²). Overlaid on Great Britain, the Philippine archipelago stretches from northern Scotland all the way down to southern France.',
    distortionAngle:
      'At 54.4°N, the UK inflates 2.95× in area compared with 1.05× for the tropical Philippines at 12.9°N—a 2.81× distortion bias favoring Britain on flat maps.',
    travelContext:
      'From northern Luzon to southern Mindanao, the Philippines spans 1,850 km—nearly double the 968 km length of Great Britain.',
    overlayLat: 54.4,
    overlayLon: -2.5,
  },
  {
    slug: 'colombia-vs-south-africa',
    aId: 'colombia',
    bId: 'south-africa',
    category: 'asia-americas',
    title: 'Colombia vs South Africa True Size | RealMapSize',
    uniqueIntro:
      'Colombia (1,141,748 km²) and South Africa (1,221,037 km²) are surprisingly close continental heavyweights, separated by just 6.9% in total area. Both are more than twice the size of France and span dramatically varied mountain and coastal biomes.',
    distortionAngle:
      'Colombia sits just 4.1° north of the Equator (1.01× Mercator area), whereas South Africa at 29.0°S inflates 1.31×, giving South Africa a 30% visual boost.',
    travelContext:
      'Crossing Colombia from the Caribbean coast at Cartagena to Leticia on the Amazon River spans 1,750 km across three Andean mountain ranges.',
    overlayLat: -29.0,
    overlayLon: 24.7,
  },
  {
    slug: 'peru-vs-alaska',
    aId: 'peru',
    bId: 'alaska',
    category: 'us-states',
    title: 'Peru vs Alaska True Size Map | RealMapSize',
    uniqueIntro:
      'On flat world maps, Alaska looks four to five times larger than Peru. Pull Alaska south to the Andes and reality hits hard: Alaska (1,723,337 km²) is only 34.1% larger (1.34×) than Peru (1,285,216 km²), and both stretch roughly 2,050 to 2,100 km north to south.',
    distortionAngle:
      'Alaska’s sub-Arctic 64.2°N center multiplies projected area by 5.27× against Peru’s 1.03× at 9.2°S—a staggering 5.12× Mercator distortion flip.',
    travelContext:
      'Peru’s Pan-American Highway runs over 2,400 km along the Pacific desert coast from the Ecuadorian border to Chile.',
    overlayLat: -9.2,
    overlayLon: -75.0,
  },
  {
    slug: 'mongolia-vs-iran',
    aId: 'mongolia',
    bId: 'iran',
    category: 'asia-americas',
    title: 'Mongolia vs Iran True Size Map | RealMapSize',
    uniqueIntro:
      'Mongolia (1,564,116 km²) and Iran (1,648,195 km²) are almost identical in land area—Iran leads by just 5.4%—yet their human geography sits at opposite extremes: Iran supports 90.6 million people while Mongolia houses 3.5 million, making Mongolia the least densely populated sovereign state on Earth.',
    distortionAngle:
      'At 46.9°N, Mongolia stretches 2.14× on Mercator maps compared with Iran’s 1.40× at 32.4°N, making Mongolia appear 53% wider than Iran.',
    travelContext:
      'Mongolia measures 2,392 km east to west across the Altai Mountains and Gobi steppe—about 500 km wider than Iran.',
    overlayLat: 32.4,
    overlayLon: 53.7,
  },
  {
    slug: 'kazakhstan-vs-argentina',
    aId: 'kazakhstan',
    bId: 'argentina',
    category: 'giants',
    title: 'Kazakhstan vs Argentina True Size | RealMapSize',
    uniqueIntro:
      'Argentina (#8 worldwide at 2,780,400 km²) and Kazakhstan (#9 at 2,724,900 km²) are virtually tied in true land area—differing by just 2.0%—yet oriented orthogonally: Kazakhstan stretches 3,000 km east-to-west across Central Asia while Argentina runs 3,694 km north-to-south.',
    distortionAngle:
      'Kazakhstan at 48.0°N gets 2.23× Mercator area inflation versus Argentina’s 1.63× at 38.4°S, giving Kazakhstan a 37% visual advantage on flat charts.',
    travelContext:
      'Kazakhstan is the largest landlocked country on Earth—nearly equal in total area to all of Western Europe combined.',
    overlayLat: -38.4,
    overlayLon: -63.6,
  },
  {
    slug: 'iran-vs-alaska',
    aId: 'iran',
    bId: 'alaska',
    category: 'mercator-myths',
    title: 'Iran vs Alaska True Size Map | RealMapSize',
    uniqueIntro:
      'Few map users guess that Iran (1,648,195 km²) nearly equals the entire state of Alaska (1,723,337 km²)—Alaska leads by only 4.6%. Drag Alaska south over Tehran and the two outlines overlap almost one-to-one in land footprint.',
    distortionAngle:
      'Alaska’s 64.2°N latitude produces 5.27× Mercator area stretch versus Iran’s 1.40× at 32.4°N, making Alaska appear nearly four times bigger when they are practically identical.',
    travelContext:
      'Iran spans 1,900 km from the Turkish border to Baluchestan across two major mountain chains and the Dasht-e Kavir desert.',
    overlayLat: 32.4,
    overlayLon: 53.7,
  },
];

function pluralizeTerritory(shortName: string): string {
  if (/s$/i.test(shortName)) return `${shortName}-sized areas`;
  if (/y$/i.test(shortName) && !/[aeiou]y$/i.test(shortName)) return `${shortName.slice(0, -1)}ies`;
  return `${shortName}s`;
}

export const COMPARISONS: ComparisonPair[] = RAW_COMPARISONS.map((raw) => {
  const a = TERRITORY_MAP.get(raw.aId)!;
  const b = TERRITORY_MAP.get(raw.bId)!;
  const larger = a.areaKm2 >= b.areaKm2 ? a : b;
  const smaller = a.areaKm2 >= b.areaKm2 ? b : a;
  const ratio = Number((larger.areaKm2 / smaller.areaKm2).toFixed(2));
  const pctDiff = Math.round(((larger.areaKm2 - smaller.areaKm2) / smaller.areaKm2) * 100);
  const aInfl = Number(mercatorAreaInflation(a.lat).toFixed(2));
  const bInfl = Number(mercatorAreaInflation(b.lat).toFixed(2));
  const aLin = Number(mercatorLinearScale(a.lat).toFixed(2));
  const bLin = Number(mercatorLinearScale(b.lat).toFixed(2));
  const apparentRatioShift = Number((Math.max(aInfl, bInfl) / Math.min(aInfl, bInfl)).toFixed(2));

  const bullets = [
    `True land area: ${larger.name} (${larger.areaKm2.toLocaleString('en-US')} km² / ${larger.areaSqMi.toLocaleString('en-US')} sq mi) is ${ratio}× larger (+${pctDiff}%) than ${smaller.name} (${smaller.areaKm2.toLocaleString('en-US')} km²).`,
    `Mercator area inflation: ${a.name} stretches ${aInfl}× (${aLin}× linear) at ${Math.abs(a.lat).toFixed(1)}°${a.lat >= 0 ? 'N' : 'S'}, while ${b.name} stretches ${bInfl}× (${bLin}× linear) at ${Math.abs(b.lat).toFixed(1)}°${b.lat >= 0 ? 'N' : 'S'} (a ${apparentRatioShift}× relative visual shift).`,
    `Span & dimensions: ${a.name} runs ${a.northSouthKm.toLocaleString('en-US')} km N–S by ${a.eastWestKm.toLocaleString('en-US')} km E–W; ${b.name} runs ${b.northSouthKm.toLocaleString('en-US')} km N–S by ${b.eastWestKm.toLocaleString('en-US')} km E–W.`,
    `Export ready: drag, rotate (-180° to +180°), and save a 1080×1080 or 1080×1920 PNG poster directly inside your browser with verified 2026 UN data.`,
  ];

  const faqs = [
    {
      q: `Is ${a.name} bigger than ${b.name} in real life?`,
      a:
        a.areaKm2 >= b.areaKm2
          ? `Yes. ${a.name} covers ${a.areaKm2.toLocaleString('en-US')} km² (${a.areaSqMi.toLocaleString('en-US')} sq mi), making it ${ratio}× larger (${pctDiff}% bigger) than ${b.name} at ${b.areaKm2.toLocaleString('en-US')} km².`
          : `No. ${b.name} is actually ${ratio}× larger (${pctDiff}% bigger) at ${b.areaKm2.toLocaleString('en-US')} km² compared with ${a.name} at ${a.areaKm2.toLocaleString('en-US')} km².`,
    },
    {
      q: `How many ${pluralizeTerritory(smaller.shortName)} fit inside ${larger.shortName}?`,
      a: `By total area, ${smaller.name} fits roughly ${ratio} times inside ${larger.name} (${smaller.areaKm2.toLocaleString('en-US')} km² vs ${larger.areaKm2.toLocaleString('en-US')} km²).`,
    },
    {
      q: `Why does ${a.name} vs ${b.name} look different on Google Maps?`,
      a: `Web Mercator stretches area by sec²(latitude). Because ${a.name} sits at ${Math.abs(a.lat).toFixed(1)}°${a.lat >= 0 ? 'N' : 'S'} (${aInfl}× area stretch) and ${b.name} sits at ${Math.abs(b.lat).toFixed(1)}°${b.lat >= 0 ? 'N' : 'S'} (${bInfl}× area stretch), flat maps shift their apparent size ratio by ${apparentRatioShift}×.`,
    },
  ];

  return {
    ...raw,
    a,
    b,
    larger,
    smaller,
    ratio,
    pctDiff,
    aInfl,
    bInfl,
    aLin,
    bLin,
    apparentRatioShift,
    bullets,
    faqs,
  };
});

export const COMPARISON_MAP = new Map<string, ComparisonPair>(
  COMPARISONS.map((c) => [c.slug, c]),
);

export function getComparisonsForTerritory(territoryId: string): ComparisonPair[] {
  return COMPARISONS.filter((c) => c.aId === territoryId || c.bId === territoryId);
}

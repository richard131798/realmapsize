export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface CartographyGuide {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  readMinutes: number;
  updated: string;
  heroCompare: [string, string];
  summary: string;
  sections: GuideSection[];
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
}

export const CARTOGRAPHY_GUIDES: CartographyGuide[] = [
  {
    slug: 'mercator-projection-distortion-math',
    title: 'Mercator Distortion Math Explained | RealMapSize',
    shortTitle: 'Mercator Projection Distortion Math',
    description:
      'Understand the exact sec(φ) linear and sec²(φ) areal math behind Mercator map distortion from 0° to 80° latitude, with 2026 area tables.',
    category: 'Projection Math',
    readMinutes: 6,
    updated: 'December 2026',
    heroCompare: ['greenland', 'africa'],
    summary:
      'Every flat world map compromises between shape, angle, distance, and area. Gerardus Mercator published his cylindrical projection in 1569 specifically so ship captains could plot straight compass bearings (rhumb lines). Over 450 years later, Web Mercator powers nearly every slippy web map because local street intersections stay at crisp 90° angles, yet polar land areas grow exponentially toward infinity.',
    sections: [
      {
        heading: 'The Two Formulas Driving Every Mercator Map',
        paragraphs: [
          'On a spherical Earth of radius R (approximately 6,371 km), a circle of latitude at angle φ has a circumference of 2πR cos(φ), which shrinks steadily as you move away from the Equator. Because Mercator wraps Earth onto a cylinder of constant width 2πR, every east-west segment at latitude φ must be stretched horizontally by the secant factor 1 / cos(φ).',
          'To keep local angles and country shapes conformal (so a 90° street corner in Stockholm still renders at 90° on screen), Mercator must stretch the north-south axis by the exact same factor 1 / cos(φ). Multiplying horizontal stretch by vertical stretch produces the areal distortion law: projected area inflates by sec²(φ) = 1 / cos²(φ).',
          'This explains why distortion feels invisible when zooming into a city neighborhood spanning 10 km, yet breaks intuition across continental distances. At the Equator (0°), cos(0°) = 1 and error is 0%. By 30° latitude (Cairo, New Orleans, Shanghai), area inflates by 33.3% (1.33×). At 60° latitude (Oslo, Anchorage, Helsinki), cos(60°) = 0.5, so linear widths double (2.00×) and areas quadruple (4.00×, a +300% expansion).',
        ],
        bullets: [
          'Linear scale factor k = sec(φ) = 1 / cos(φ): doubles every east-west and north-south dimension at 60° latitude.',
          'Areal scale factor k² = sec²(φ) = 1 / cos²(φ): reaches 4.00× at 60°, 8.55× at 70°, and 33.16× at 80°.',
          'Web Mercator (EPSG:3857) clips the globe at ±85.0511° so the full world fits inside a square 256×256 px root tile.',
          'Relative distortion when dragging Territory A from originLat to currentLat equals cos(originLat) / cos(currentLat) linearly.',
        ],
      },
      {
        heading: 'Mercator Scale Inflation Table by Latitude (0° to 80°)',
        paragraphs: [
          'Use this reference table to audit any flat map or classroom chart. Notice how modest the error stays across the tropics (0° to 20° stays under 13.2% area stretch), followed by a steep vertical climb past 50° latitude where Northern Europe, Canada, Russia, Alaska, and Greenland reside.',
        ],
        table: {
          headers: ['Latitude (φ)', 'cos(φ)', 'Linear Stretch', 'Area Stretch', 'Area Inflation %', 'Example Cities / Regions'],
          rows: [
            ['0° (Equator)', '1.000', '1.00×', '1.00×', '0%', 'Quito, Nairobi, Singapore, Indonesia'],
            ['15° N/S', '0.966', '1.04×', '1.07×', '+7%', 'Bangkok, Manila, Dakar, Brazil'],
            ['30° N/S', '0.866', '1.15×', '1.33×', '+33%', 'Austin, Cairo, Shanghai, Perth'],
            ['45° N/S', '0.707', '1.41×', '2.00×', '+100%', 'Milan, Portland, Ottawa, Hokkaido'],
            ['55° N/S', '0.574', '1.74×', '3.04×', '+204%', 'Edinburgh, Copenhagen, Moscow'],
            ['60° N/S', '0.500', '2.00×', '4.00×', '+300%', 'Oslo, Stockholm, Helsinki, Anchorage'],
            ['70° N/S', '0.342', '2.92×', '8.55×', '+755%', 'Northern Norway, Greenland, Nunavut'],
            ['80° N/S', '0.174', '5.76×', '33.16×', '+3,216%', 'Svalbard, Ellesmere Island'],
          ],
        },
      },
      {
        heading: 'How True-Size Dragging Eliminates Distortion Per Vertex',
        paragraphs: [
          'A naive country comparator scales an entire country polygon by a single centroid constant. That works reasonably well for compact regions like Spain or Poland, but introduces visible warping on tall territories like Chile (spanning 38 degrees of latitude from 18°S to 56°S) or Japan (spanning 15 degrees from Kyushu to Hokkaido).',
          'In our interactive comparator, every polygon vertex computes its true spherical offset from the territory’s native origin, applies your chosen rotation angle (-180° to +180°), and re-projects onto the target Mercator coordinates using that vertex’s new instantaneous latitude. As you pull Chile northward across the Equator and up into Scandinavia, its tip shrinks at 0° and expands naturally as it reaches Norway.',
          'When exporting 1080×1080 or 1080×1920 comparison posters, the renderer normalizes all active outlines into a shared equal-area local tangent plane so both silhouettes sit at exact 1:1 true proportion side by side.',
        ],
      },
      {
        heading: 'When Equal-Area Projections Outperform Mercator',
        paragraphs: [
          'If your goal is turn-by-turn road navigation or street-level urban mapping, Web Mercator remains ideal because buildings and intersections never shear. For thematic world maps showing population density, deforestation, renewable energy, or country comparisons, equal-area projections are far superior.',
          'The Equal Earth projection (introduced in 2018) preserves true relative land area while maintaining visually pleasant curved meridians. National Geographic has used Winkel Tripel since 1998 as a balanced compromise that limits area error to roughly 20% across mid-latitudes while avoiding the extreme vertical stretching of Gall-Peters.',
        ],
      },
    ],
    relatedSlugs: ['greenland-vs-africa', 'russia-vs-africa', 'alaska-vs-usa', 'sweden-vs-california'],
    faqs: [
      {
        q: 'Why does Web Mercator stop at 85.05 degrees latitude?',
        a: 'Because tan(π/4 + φ/2) approaches infinity at 90°, cutting the map at 85.051129° produces a neat square map tile (1:1 aspect ratio) that subdivides cleanly into 256×256 px zoom tiles.',
      },
      {
        q: 'At what latitude does Mercator double a country’s apparent area?',
        a: 'Exactly at 45.0° north or south latitude, where cos(45°) = 0.7071 and 1 / cos²(45°) = 2.00 (+100% area inflation).',
      },
      {
        q: 'Does Google Maps still use Mercator when zoomed out?',
        a: 'Desktop browsers switched to a 3D globe view at low zoom levels in 2018, though mobile embeds, printed wall charts, and many GIS web tiles still default to Web Mercator.',
      },
    ],
  },
  {
    slug: 'why-greenland-looks-bigger-than-africa',
    title: 'Why Greenland Looks Bigger Than Africa | RealMapSize',
    shortTitle: 'Why Greenland Looks Bigger Than Africa',
    description:
      'Africa is 14.0× larger than Greenland (30.37M vs 2.17M km²). See the latitude math, real overlays, and 7 countries that are actually larger than Greenland.',
    category: 'Mercator Myths',
    readMinutes: 5,
    updated: 'December 2026',
    heroCompare: ['greenland', 'africa'],
    summary:
      'Ask ten people to estimate how many Greenlands fit inside Africa after glancing at a classroom wall map and most guess one or two. The verified 2026 UN answer is 14.02. Africa covers 30,370,000 km² across 54 sovereign nations, while Greenland covers 2,166,086 km².',
    sections: [
      {
        heading: 'How a 14× Reality Turns Into a 1:1 Optical Illusion',
        paragraphs: [
          'Greenland’s landmass runs from 59.8°N at Cape Farewell all the way to 83.6°N at Kaffeklubben Island, putting its geographic centroid near 71.7°N. At 71.7°N, the cosine of latitude drops to 0.314, so linear features expand 3.18× and projected area explodes by 10.1× (+910%). Near Greenland’s northern ice sheet at 80°N, area inflation passes 33×.',
          'Africa experiences the exact opposite geometry. The Equator cuts straight through Gabon, the Republic of the Congo, the Democratic Republic of the Congo, Uganda, Kenya, and Somalia. Roughly 70% of Africa lies between 23.5°N and 23.5°S, where Mercator area distortion stays under 19%.',
          'Combine Greenland’s 10.1× polar inflation with Africa’s near-1.0× equatorial honesty and the apparent ratio collapses from 14:1 to roughly 1.3:1—close enough that human eyes judge them nearly equal at a glance.',
        ],
      },
      {
        heading: 'Seven Countries & Territories Larger Than or Matching Greenland',
        paragraphs: [
          'Dragging Greenland southward across the Equator reveals that Greenland is actually smaller than several individual countries—including one nation wholly inside Africa (Algeria at 2.38M km² and DR Congo at 2.34M km²) and almost identical to Saudi Arabia and Mexico.',
        ],
        table: {
          headers: ['Territory', 'True Area (km²)', 'Ratio vs Greenland', 'Centroid Lat', 'Mercator Area Stretch'],
          rows: [
            ['Africa (Continent)', '30,370,000 km²', '14.02× larger', '1.5° N', '1.00× (0%)'],
            ['Brazil', '8,515,767 km²', '3.93× larger', '14.2° S', '1.06× (+6%)'],
            ['Australia', '7,692,024 km²', '3.55× larger', '25.3° S', '1.22× (+22%)'],
            ['India', '3,287,263 km²', '1.52× larger', '21.8° N', '1.16× (+16%)'],
            ['Argentina', '2,780,400 km²', '1.28× larger', '38.4° S', '1.63× (+63%)'],
            ['DR Congo', '2,344,858 km²', '1.08× larger', '4.0° S', '1.01× (+1%)'],
            ['Greenland', '2,166,086 km²', '1.00× baseline', '71.7° N', '10.14× (+914%)'],
            ['Saudi Arabia', '2,149,690 km²', '0.99× (almost tied)', '23.9° N', '1.19× (+19%)'],
            ['Mexico', '1,964,375 km²', '0.91× (9% smaller)', '23.6° N', '1.19× (+19%)'],
          ],
        },
        bullets: [
          'Africa easily holds the United States, China, India, Japan, and most of Europe simultaneously with space to spare.',
          'The Democratic Republic of the Congo alone (2.34M km²) beats Greenland by 8.2% in real land area.',
          'Saudi Arabia (2.15M km²) trails Greenland by less than 1%, yet looks roughly 8 times smaller on classroom Mercator charts.',
          'Flying across Africa from Cairo to Cape Town takes over 9 hours 30 minutes nonstop (7,250 km).',
        ],
      },
      {
        heading: 'Why Geography Teachers Use Interactive Overlays Today',
        paragraphs: [
          'Static equal-area maps help correct bias, but dragging Greenland live over Kenya, Brazil, or India triggers immediate spatial intuition. Watching a polar giant shrink by 90% in real time as it crosses the Tropic of Cancer cements the sec²(φ) rule faster than any textbook paragraph.',
          'Educators can embed our free ?embed=1 widget directly into lesson plans or download 1080×1920 posters for classroom slides without creating an account.',
        ],
      },
    ],
    relatedSlugs: ['greenland-vs-africa', 'greenland-vs-australia', 'greenland-vs-brazil', 'greenland-vs-india'],
    faqs: [
      {
        q: 'How many times does Greenland fit into Africa?',
        a: 'Greenland (2,166,086 km²) fits 14.02 times inside Africa (30,370,000 km²) by total area.',
      },
      {
        q: 'Is Greenland bigger than Australia?',
        a: 'No. Australia (7,692,024 km²) is 3.55× larger than Greenland, which is why Australia is classified as a continent rather than an island.',
      },
      {
        q: 'Which African countries are bigger than Greenland?',
        a: 'Both Algeria (2,381,741 km²) and the Democratic Republic of the Congo (2,344,858 km²) individually surpass Greenland in true land area.',
      },
    ],
  },
  {
    slug: 'us-states-compared-to-european-countries',
    title: 'US States vs European Countries Scale | RealMapSize',
    shortTitle: 'US States vs European Countries',
    description:
      'Compare Texas, California, and Alaska directly against France, Germany, Spain, Ukraine, and the UK at true 1:1 scale with driving times and distortion data.',
    category: 'Regional Scale',
    readMinutes: 6,
    updated: 'December 2026',
    heroCompare: ['texas', 'europe'],
    summary:
      'Visitors crossing the Atlantic in either direction frequently misjudge regional travel distances. Europeans often underestimate how long it takes to cross a single American state, while Americans rarely realize how far north Europe sits—London (51.5°N) lies north of Calgary, and Rome (41.9°N) aligns with Chicago and Boston.',
    sections: [
      {
        heading: 'The Latitude Gap Between the US and Europe',
        paragraphs: [
          'Most of Western and Central Europe sits between 43°N and 60°N, kept temperate by the Gulf Stream and North Atlantic Drift. The contiguous United States sits roughly 10 to 15 degrees farther south, centered around 39.5°N (with Texas at 31.5°N, matching Cairo and Shanghai).',
          'Because of that 10 to 15 degree latitude gap, Mercator maps inflate European countries by 50% to 120% relative to southern and western US states. As a result, Germany (357,588 km²) looks larger than California (423,970 km²) on web maps even though California is 18.6% bigger, and France (551,695 km²) looks as big as Texas (695,662 km²) despite Texas holding a 26.1% advantage.',
        ],
      },
      {
        heading: 'Head-to-Head Table: Major US States vs European Nations',
        paragraphs: [
          'Every entry below uses 2026 verified total land-and-inland-water area alongside real highway or rail crossing times so trip planners can calibrate itinerary expectations accurately.',
        ],
        table: {
          headers: ['US State', 'State Area (km²)', 'Closest European Match', 'European Area (km²)', 'True Size Ratio', 'Relative Mercator Bias'],
          rows: [
            ['Alaska', '1,723,337 km²', 'France + Spain + Germany + Italy', '1,716,615 km²', '1.00× (equal)', 'Alaska +118% inflated'],
            ['Texas', '695,662 km²', 'Ukraine (largest in Europe)', '603,550 km²', 'Texas 1.15× bigger', 'Ukraine +65% inflated'],
            ['Texas', '695,662 km²', 'Metropolitan France', '551,695 km²', 'Texas 1.26× bigger', 'France +54% inflated'],
            ['Texas', '695,662 km²', 'Germany', '357,588 km²', 'Texas 1.95× bigger', 'Germany +85% inflated'],
            ['California', '423,970 km²', 'Sweden', '450,295 km²', 'Sweden 1.06× bigger', 'Sweden +187% inflated'],
            ['California', '423,970 km²', 'Italy', '301,340 km²', 'California 1.41× bigger', 'Italy +16% inflated'],
            ['California', '423,970 km²', 'United Kingdom', '243,610 km²', 'California 1.74× bigger', 'UK +87% inflated'],
          ],
        },
        bullets: [
          'Texas (695,662 km²) beats every single country located wholly inside Europe, surpassing Ukraine by 15.3% and Spain by 37.5%.',
          'California (423,970 km²) is 18.6% larger than Germany, 40.7% larger than Italy, and 74.0% larger than the United Kingdom.',
          'Alaska (1,723,337 km²) equals 40.7% of the entire 27-country European Union on its own.',
          'Driving across Texas (12 hours, 1,244 km) covers the same road distance as driving from Paris across Germany into Vienna.',
        ],
      },
      {
        heading: 'Population Density vs Physical Space',
        paragraphs: [
          'Comparing area without population tells only half the story. Germany fits 84.5 million residents into 357,588 km² (236 people per km²), whereas Texas spreads 30.9 million residents across 695,662 km² (44 people per km²). That 5.3× density difference explains why high-speed rail networks connect major European capitals in 2 to 4 hours while American interstate highways remain dominant across wide western basins.',
        ],
      },
    ],
    relatedSlugs: ['texas-vs-europe', 'france-vs-texas', 'germany-vs-texas', 'uk-vs-california'],
    faqs: [
      {
        q: 'Which US state is closest in size to France?',
        a: 'Texas is 26% larger than metropolitan France (695,662 vs 551,695 km²), while California is 23% smaller (423,970 km²).',
      },
      {
        q: 'Is California bigger than the United Kingdom?',
        a: 'Yes. California (423,970 km²) is 74.0% larger (1.74×) than the entire United Kingdom (243,610 km²).',
      },
      {
        q: 'How big is Alaska compared to Europe?',
        a: 'Alaska (1,723,337 km²) roughly equals the combined area of France, Spain, Germany, and Italy, or 16.9% of all geographic Europe.',
      },
    ],
  },
  {
    slug: 'true-island-and-archipelago-sizes',
    title: 'True Island Sizes: Japan, UK, Indonesia | RealMapSize',
    shortTitle: 'True Island & Archipelago Sizes',
    description:
      'Discover the real land area and coastal spans of Japan, Indonesia, Madagascar, New Zealand, the UK, the Philippines, and Iceland without Mercator distortion.',
    category: 'Islands & Oceans',
    readMinutes: 5,
    updated: 'December 2026',
    heroCompare: ['uk', 'japan'],
    summary:
      'Islands suffer from two opposite perception errors on world maps: open ocean around them makes them feel smaller than continental neighbors, while high-latitude islands like Iceland and Great Britain get inflated dramatically by Mercator compared with equatorial archipelagos like Indonesia and Madagascar.',
    sections: [
      {
        heading: 'Why Equatorial Islands Always Surprise Map Readers',
        paragraphs: [
          'Indonesia spans 5,120 km along the Equator from Aceh to Papua—over 600 km wider than the contiguous United States from coast to coast. Yet because Indonesia sits right on 0° latitude (1.00× Mercator scale) and breaks into 17,000+ islands separated by blue sea, casual observers routinely rank it smaller than Western Europe.',
          'Madagascar tells the same story in the Indian Ocean. Covering 587,041 km² at 18.8°S, Madagascar is 6.4% larger than metropolitan France and 2.41× larger than the United Kingdom. When dragged over Western Europe, Madagascar stretches from Edinburgh down past Madrid.',
          'Meanwhile, Iceland sits at 64.9°N where Mercator stretches its area by 5.55× (+455%). On North Atlantic wall maps Iceland looks almost half the size of Britain, yet in reality Iceland (103,000 km²) is smaller than South Korea and only 42% of the UK.',
        ],
      },
      {
        heading: 'True Scale Ranking of 7 Iconic Island Nations',
        paragraphs: [
          'Compare verified land area alongside end-to-end span (which drives climate diversity and domestic flight times). Notice how Japan and New Zealand punch far above their land area in north-south reach.',
        ],
        table: {
          headers: ['Island / Archipelago', 'True Area (km²)', 'Longest Span (km)', 'Centroid Lat', 'Mercator Area Stretch', 'Continental Benchmark'],
          rows: [
            ['Indonesia', '1,904,569 km²', '5,120 km E–W', '2.5° S', '1.00× (0%)', '97% of Mexico; wider than Lower 48 US'],
            ['Madagascar', '587,041 km²', '1,580 km N–S', '18.8° S', '1.12× (+12%)', '1.06× France; 1.38× California'],
            ['Japan', '377,975 km²', '2,400 km N–S', '36.2° N', '1.54× (+54%)', '1.55× UK; 1.06× Germany'],
            ['Philippines', '300,000 km²', '1,850 km N–S', '12.9° N', '1.05× (+5%)', '99.6% of Italy (nearly identical)'],
            ['New Zealand', '268,021 km²', '1,600 km N–S', '41.5° S', '1.78× (+78%)', '1.10× United Kingdom'],
            ['United Kingdom', '243,610 km²', '968 km N–S', '54.4° N', '2.95× (+195%)', '57% of California; 35% of Texas'],
            ['Iceland', '103,000 km²', '500 km E–W', '64.9° N', '5.55× (+455%)', '1.03× South Korea; 42% of UK'],
          ],
        },
        bullets: [
          'Japan (377,975 km²) beats the UK by 55.2% in area and stretches 2.48× farther north to south.',
          'New Zealand (268,021 km²) is 10% larger than the UK despite appearing smaller on northern-biased maps.',
          'The Philippines (300,000 km²) virtually matches Italy (301,340 km²) in total land area across 7,600+ islands.',
          'A direct flight across Indonesia from Sumatra to Papua takes over 6 hours—longer than flying New York to Los Angeles.',
        ],
      },
      {
        heading: 'Using Rotation to Measure Archipelago Reach',
        paragraphs: [
          'Because islands like Japan, New Zealand, and the Philippines curve diagonally across ocean trenches, rotating them in our True-Size Stage (-180° to +180°) helps align them along familiar coastlines. Try dragging Japan onto the US East Coast and rotating it +15° to see Hokkaido cover Maine while Kyushu reaches Georgia and northern Florida.',
        ],
      },
    ],
    relatedSlugs: ['uk-vs-japan', 'indonesia-vs-usa', 'madagascar-vs-france', 'uk-vs-new-zealand'],
    faqs: [
      {
        q: 'Which is larger, Japan or the United Kingdom?',
        a: 'Japan (377,975 km²) is 55.2% larger (1.55×) than the United Kingdom (243,610 km²).',
      },
      {
        q: 'Is Madagascar really bigger than France?',
        a: 'Yes. Madagascar covers 587,041 km², making it 6.4% larger than metropolitan France (551,695 km²).',
      },
      {
        q: 'How wide is Indonesia compared to the United States?',
        a: 'Indonesia stretches 5,120 km from Sumatra to Papua, exceeding the 4,510 km coast-to-coast width of the contiguous United States by over 600 km.',
      },
    ],
  },
];

export const GUIDE_MAP = new Map<string, CartographyGuide>(
  CARTOGRAPHY_GUIDES.map((g) => [g.slug, g]),
);

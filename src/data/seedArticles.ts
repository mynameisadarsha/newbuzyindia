import { NEWS_MEDIA } from '../assets/media';
import type { ArticleRecord } from '../types/news';

export const LEGACY_SEED_IDS = [
  'seed-global-climate-trade-accord',
  'seed-rbi-liquidity-markets-rally',
  'seed-breaking-urban-rail-expansion',
  'seed-parliament-winter-policy-agenda',
  'seed-sports-night-cricket-thriller',
  'seed-blog-independent-daily-journalism',
  'seed-current-ai-skills-public-colleges',
  'seed-financial-personal-tax-checklist',
  'seed-world-shipping-corridor-update',
  'seed-politics-rural-broadband-phase',
];

export const SEED_ARTICLES: ArticleRecord[] = [
  // CURRENT AFFAIRS (2)
  {
    id: 'cur-chief-secretaries-2026',
    slug: 'pm-chairs-sixth-national-conference-of-chief-secretaries',
    title: 'Sixth National Conference of Chief Secretaries Charts Cooperative Growth Roadmap',
    excerpt:
      'Top state and central administrators gathered in New Delhi on December 26–27 to accelerate deregulation, piped gas access, and technology-led governance.',
    content: `Prime Minister Narendra Modi chaired the sixth National Conference of Chief Secretaries in New Delhi across December 26 and 27, bringing senior civil servants from across states together to sharpen execution on shared national priorities.

Centered on the theme of Viksit Rajya for Viksit Bharat 2047, working sessions examined mining-led regional growth, faster infrastructure clearances, and streamlining compliance under the second phase of deregulation.

Delegates also reviewed practical lessons from states rolling out piped natural gas networks, modernized land records, and digital grievance portals built to shorten approval waits for households and local enterprises.

Alongside domestic execution, briefing panels explored how India’s recently negotiated trade agreements can open fresh manufacturing and services opportunities beyond traditional metro corridors.`,
    category: 'current',
    coverImage: NEWS_MEDIA.techEconomy,
    coverCaption: 'Urban infrastructure and technology-enabled public services anchored discussions in New Delhi.',
    authorName: 'Meera Nair',
    authorRole: 'National Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: true,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798362000000,
    updatedAtMs: 1798362000000,
    isSeedPreview: true,
  },
  {
    id: 'cur-online-safety-it-act',
    slug: 'india-accelerates-online-safety-and-it-act-consultations',
    title: 'Union Government Steps Up Consultations to Tackle Deepfakes and Digital Arrest Scams',
    excerpt:
      'Following Good Governance Day, policymakers are reviewing social media accountability rules and potential updates to the Information Technology Act.',
    content: `Rising public concern over synthetic deepfakes, coordinated financial impersonation, and so-called digital arrest scams has pushed online safety reforms near the top of New Delhi’s administrative agenda as 2026 concludes.

Marked alongside Good Governance Day on December 25, stakeholder consultations have focused on algorithmic transparency, faster takedown obligations for verified fraud networks, and clearer reporting channels for affected families.

Legal observers note that a modernized statutory framework could replace patchwork rules crafted more than two decades ago under the Information Technology Act, 2000, aligning enforcement with today’s smartphone-first payments and media ecosystem.`,
    category: 'current',
    coverImage: NEWS_MEDIA.editorialBlog,
    coverCaption: 'Cyber accountability and digital literacy are central to upcoming policy reviews.',
    authorName: 'Kavya Sharma',
    authorRole: 'Current Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '26 Dec 2026',
    createdAtMs: 1798340000000,
    updatedAtMs: 1798340000000,
    isSeedPreview: true,
  },

  // FINANCIAL NEWS (2)
  {
    id: 'fin-nifty-rbi-year-end-2026',
    slug: 'nifty-consolidates-near-25000-amid-fii-flows-and-rbi-stance',
    title: 'Nifty Consolidates Near 25,000 Mark as Markets Weigh GDP Strength Against RBI Caution',
    excerpt:
      'With Q2 FY27 growth printing at 7.9% and the RBI focused on inflation control, year-end investors turn selective across banking and industrial stocks.',
    content: `Indian equity benchmarks moved in a measured range through the final trading week of December 2026, with the Nifty hovering around the 25,000 to 25,280 band after retreating modestly from earlier monthly highs.

Near-term trading reflects cautious foreign institutional positioning and elevated year-end profit booking, even as domestic macro fundamentals remain comparatively sturdy. Official figures recently placed India’s Q2 FY27 GDP expansion at 7.9% year-on-year, beating earlier consensus forecasts.

On the policy side, the Reserve Bank of India’s Monetary Policy Committee has emphasized price stability after implementing a 50 basis point repo rate hike to contain sticky inflation pressures. Lenders have meanwhile received guidance to preserve disciplined loan-to-value cushions across gold-backed credit portfolios, keeping collateral auctions as a final resort.

Portfolio strategists advise long-term retail investors to stay disciplined ahead of the January earnings season, watching margin commentary and export order pipelines closely.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'Mumbai’s financial district entering the final trading week of December 2026.',
    authorName: 'Rohan Kulkarni',
    authorRole: 'Markets & Economy Editor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798359000000,
    updatedAtMs: 1798359000000,
    isSeedPreview: true,
  },
  {
    id: 'fin-india-uk-dialogue-exports',
    slug: 'india-exports-top-860-billion-amid-uk-financial-dialogue',
    title: 'India’s Export Momentum and India-UK Financial Dialogue Anchor 2027 Trade Outlook',
    excerpt:
      'Policymakers point to $860 billion in exports and deeper bilateral services ties as buffers against slower global demand.',
    content: `India is closing the calendar year with services and merchandise trade remaining bright spots in the broader growth picture, highlighted by total exports crossing $860 billion in the preceding fiscal period.

At the 14th India-UK Economic and Financial Dialogue in New Delhi, officials reviewed practical steps to widen cross-border investment flows, deepen capital market cooperation, and expand market access for fintech and green infrastructure firms.

Economists note that diversified export partners—spanning Europe, the Gulf, and North America—are helping steady external balances while manufacturing capacity scales up under domestic incentive programs.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'Bilateral economic talks focused on capital flows and financial services cooperation.',
    authorName: 'Rohan Kulkarni',
    authorRole: 'Markets & Economy Editor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '26 Dec 2026',
    createdAtMs: 1798330000000,
    updatedAtMs: 1798330000000,
    isSeedPreview: true,
  },

  // POLITICAL NEWS (2)
  {
    id: 'pol-karnataka-state-symbols-bill',
    slug: 'karnataka-assembly-passes-state-symbols-bill-2026',
    title: 'Karnataka Assembly Passes State Symbols Bill, Sparking Fresh Federalism Debate',
    excerpt:
      'Unanimous passage of the legislation addressing the state flag, emblem, and song awaits formal assent while drawing national constitutional attention.',
    content: `The Karnataka Legislative Assembly unanimously cleared the Karnataka State Symbols (Prevention of Improper Use) Bill, 2026, setting out formal statutory protection for the state’s distinct flag, emblem, and anthem pending gubernatorial assent.

Supporters framed the bill as a dignified preservation of regional heritage and linguistic identity within India’s federal structure, while legal commentators revisited how state-level symbols sit alongside national integration standards and the Flag Code of India.

Across parliamentary corridors in New Delhi, analysts view the moment as another sign that questions of state autonomy, fiscal devolution, and cultural representation will remain active themes heading into upcoming state election cycles.`,
    category: 'politics',
    coverImage: NEWS_MEDIA.indiaParliament,
    coverCaption: 'Legislative developments in Bengaluru and New Delhi have reopened federal debates.',
    authorName: 'Vikramaditya Rao',
    authorRole: 'Political Correspondent',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '26 Dec 2026',
    createdAtMs: 1798335000000,
    updatedAtMs: 1798335000000,
    isSeedPreview: true,
  },
  {
    id: 'pol-anti-doping-and-pesa',
    slug: 'parliament-clears-anti-doping-amendment-reviews-pesa',
    title: 'Rajya Sabha Tightens Anti-Doping Law as Committee Urges Stronger Local Governance',
    excerpt:
      'Amended legislation criminalizes trafficking of banned sports substances while lawmakers press for closer implementation of tribal self-rule under PESA.',
    content: `The Rajya Sabha passed the National Anti-Doping (Amendment) Bill, 2026 via voice vote, strengthening India’s sports governance framework by expressly criminalizing the trafficking of prohibited performance-enhancing substances.

Separately, the Parliamentary Committee on Rural Development and Panchayati Raj urged ministries to take a more proactive coordination role in implementing the Provisions of the Panchayats (Extension to Scheduled Areas) Act across eligible states.

Lawmakers from both benches noted that timely central guidance paired with transparent state execution remains essential to ensure local communities benefit directly from public welfare allocations.`,
    category: 'politics',
    coverImage: NEWS_MEDIA.indiaParliament,
    coverCaption: 'Early morning view of the historic circular colonnades in New Delhi.',
    authorName: 'Vikramaditya Rao',
    authorRole: 'Political Correspondent',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '25 Dec 2026',
    createdAtMs: 1798250000000,
    updatedAtMs: 1798250000000,
    isSeedPreview: true,
  },

  // WORLD NEWS (2)
  {
    id: 'wld-india-canada-fta-osce',
    slug: 'india-canada-conclude-free-trade-talks-amid-global-outreach',
    title: 'India and Canada Wrap Up Major Free Trade Talks During Multi-Nation Diplomatic Tour',
    excerpt:
      'Negotiators closed a tariff-slashing bilateral pact alongside high-level strategic meetings with European Union leadership in Brussels.',
    content: `Concluding a busy mid-December diplomatic tour spanning the Czech Republic, Canada, the United States, and Belgium, India and Canada finalized negotiations on a comprehensive free trade agreement aimed at trimming or eliminating tariffs across a wide band of bilateral goods.

Business chambers in both capitals welcomed the breakthrough as a practical reset for agri-food, clean energy, education, and technology services partnerships heading into 2027.

Earlier on the same leg, talks in Brussels focused on advancing the India-EU Strategic Partnership, resilient supply chains, and coordinated standards for emerging digital infrastructure.`,
    category: 'world',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'Delegates convening at an international plenary session on trade and diplomacy.',
    authorName: 'Ananya Deshmukh',
    authorRole: 'World Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798356000000,
    updatedAtMs: 1798356000000,
    isSeedPreview: true,
  },
  {
    id: 'wld-osce-vienna-unsc-maritime',
    slug: 'osce-reaches-vienna-accord-as-un-focuses-on-seafarer-safety',
    title: 'OSCE Secures Last-Minute Leadership Accord as UN Council Addresses Seafarer Safety',
    excerpt:
      'All 57 participating states broke a deadlock at Vienna’s Hofburg Palace while UN diplomats prioritized preventative maritime diplomacy.',
    content: `Following emergency late-night talks at Vienna’s Hofburg Palace, the 57 member states of the Organization for Security and Co-operation in Europe reached a consensus leadership deal, averting a threatened institutional impasse for the regional security body.

Meanwhile in New York, the UN Security Council used its December agenda to place heightened attention on preventative diplomacy, African Union peace support coordination, and legal protections for civilian seafarers navigating contested maritime corridors.

Diplomats noted that keeping multilateral channels functional—even amid sharp geopolitical friction—remains vital to preserving shipping lanes and crisis communications.`,
    category: 'world',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'Multilateral diplomacy dominated year-end meetings in Vienna and New York.',
    authorName: 'Ananya Deshmukh',
    authorRole: 'World Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '25 Dec 2026',
    createdAtMs: 1798240000000,
    updatedAtMs: 1798240000000,
    isSeedPreview: true,
  },

  // SPORTS (3)
  {
    id: 'spt-virat-kohli-kabini-privacy-2026',
    slug: 'virat-kohli-kabini-visit-fan-ruckus-family-privacy-statement',
    title: 'Virat Kohli Condemns Fan Ruckus During Kabini Family Trip, Calls for Privacy and Safety',
    excerpt:
      'After crowds surrounded his car on the highway near H.D. Kote during a private Christmas safari holiday with Anushka Sharma and their children, Kohli said aggressive behavior crosses a line.',
    content: `A quiet year-end wildlife retreat in southern Karnataka turned into a stark privacy flashpoint this week after cricketer Virat Kohli spoke out against unruly crowds that surrounded his family’s vehicle during their trip to Kabini.

Around Christmas, Kohli traveled with his wife, actor Anushka Sharma, and their children, Vamika and Akaay, to Kabini in H.D. Kote taluk of Mysuru district for a private family holiday. Seeking a peaceful break close to nature, the couple reportedly booked out an entire riverside resort and explored the Kabini backwaters and Nagarhole National Park on jungle safari drives.

Despite keeping the itinerary off the public calendar—and wearing masks during safari rides in hopes of staying low-profile—word of the family’s presence spread quickly. Short videos of the couple on a safari jeep soon began circulating online, showing Kohli initially waving politely when spotted by fellow visitors.

However, the atmosphere changed sharply during highway transit between Kabini and the airport. Footage shared on social media showed crowds chasing and intercepting the family’s car, with several people hanging onto the vehicle and banging aggressively on the windows while the young children sat inside, leaving them frightened and confused.

On December 27, Kohli posted a strongly worded statement on X expressing his disappointment and drawing a clear boundary between admiration and intrusion.

"Stopping our car and frightening our children crosses a line. Calling it fandom doesn’t make it acceptable. My family’s safety comes first, and I’m not okay with what happened," Kohli wrote, adding an appeal for basic decency: "We should be able to take our children on a family trip and get them home safely. Please give us the space and privacy you would want for your own family."

Reacting to the episode, Karnataka Deputy Chief Minister D.K. Shivakumar said local authorities and police had not been informed beforehand about Kohli’s private schedule, making it difficult to deploy protocol security along the transit route. Shivakumar remarked that crowds naturally swell around a figure of Kohli’s stature when visits remain unannounced, and welcomed the cricketer to return to Kabini with an assurance of full security and complete privacy if the state government is notified in advance.

Known for its tranquil teak forests, rich elephant and leopard sightings along the Kabini riverbanks, and secluded eco-resorts bordering Nagarhole National Park, Kabini has long drawn travelers looking for quiet time away from city crowds. The incident has renewed debate across India over celebrity boundaries, responsible fan behavior, and the need to protect children’s privacy in public spaces.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.kabiniSafari,
    coverCaption: 'Early morning mist over the Kabini backwaters and Nagarhole forest corridor in Mysuru district, Karnataka.',
    authorName: 'BuzyIndia Sports Desk',
    authorRole: 'Sports & National Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798371000000,
    updatedAtMs: 1798371000000,
    isSeedPreview: true,
  },
  {
    id: 'spt-india-sri-lanka-t20i',
    slug: 'india-leads-sri-lanka-t20i-series-2-0-heading-to-pune',
    title: 'India Take Unassailable 2-0 Lead Over Sri Lanka Ahead of Pune T20I Finale',
    excerpt:
      'Ishan Kishan’s brisk 82 sealed the second T20I by 30 runs as teenage hitter Vaibhav Sooryavanshi closes in on 100 T20 sixes for 2026.',
    content: `Team India carry a commanding 2-0 series advantage into the third and final T20I against Sri Lanka in Pune after delivering a composed 30-run win in the second contest.

Ishan Kishan anchored the victory with a fluent 82 off the front foot, setting up a decisive middle-overs surge before India’s bowlers squeezed the chase cleanly under lights. Young sensation Vaibhav Sooryavanshi heads into the finale needing just one more maximum to register 100 T20 sixes in the 2026 calendar year.

Sri Lanka face injury concerns before the final outing with pacers Dushmantha Chameera and Binura Fernando sidelined, while India also keep a close eye on conditioning updates ahead of January’s five-match Test series against Australia.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'Floodlit stadium energy ahead of the year-end white-ball finale in Pune.',
    authorName: 'Siddharth Menon',
    authorRole: 'Sports Bureau',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798353000000,
    updatedAtMs: 1798353000000,
    isSeedPreview: true,
  },
  {
    id: 'spt-aiff-domestic-football-2026',
    slug: 'praful-patel-returns-as-aiff-president-amid-finance-review',
    title: 'Indian Football Enters Restructuring Phase as AIFF Addresses Fiscal Shortfall',
    excerpt:
      'Newly elected president Praful Patel outlines recovery steps while the Indian Women’s League delivers tight mid-season contests.',
    content: `Indian football is confronting a pivotal administrative reset after Praful Patel returned as President of the All India Football Federation for the 2026–2030 term, immediately flagging a financial shortfall of roughly ₹51.8 crore tied to earlier international friendlies.

Domestic league restructuring remains under close watch following Mohammedan Sporting Club’s withdrawal from the Indian Football League amid unpaid dues and mounting balance-sheet stress.

On the pitch, women’s domestic football provided brighter headlines, led by Kickstart FC Karnataka’s spirited 3-2 comeback victory over HOPS FC in the Indian Women’s League.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'Domestic federations enter a crucial governance cycle ahead of 2027.',
    authorName: 'Siddharth Menon',
    authorRole: 'Sports Bureau',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '25 Dec 2026',
    createdAtMs: 1798230000000,
    updatedAtMs: 1798230000000,
    isSeedPreview: true,
  },

  // LIFESTYLE (2)
  {
    id: 'lif-quiet-luxury-urban-india',
    slug: 'why-urban-india-is-choosing-quiet-craft-over-viral-trends',
    title: 'Why Urban Indian Homes and Wardrobes Are Choosing Quiet Craft Over Viral Trends',
    excerpt:
      'Fatigue with rapid micro-trends is nudging younger buyers toward handloom textiles, lasting furniture, and calmer screen-free routines.',
    content: `Across apartments in Bengaluru, Mumbai, and Pune, a softer aesthetic is quietly replacing loud internet-driven interiors. Instead of fast-cycle decor built solely for short-form reels, homeowners are prioritizing natural teak, breathable linen, matte ceramics, and pieces that age gracefully.

Retailers report similar shifts in everyday fashion: fewer logo-heavy impulse buys and stronger loyalty to independent Indian labels producing small-batch cottons, block prints, and well-cut workwear.

Design editors note that the shift reflects both practical economics and emotional fatigue. After years of algorithm-fuelled hype, thoughtful durability and calm living spaces feel genuinely refreshing.`,
    category: 'lifestyle',
    coverImage: NEWS_MEDIA.lifestyleLiving,
    coverCaption: 'Sunlit natural textures, handcrafted wood, and understated palettes define modern living.',
    authorName: 'Nandini Rao',
    authorRole: 'Lifestyle & Design Editor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798349000000,
    updatedAtMs: 1798349000000,
    isSeedPreview: true,
  },
  {
    id: 'lif-data-driven-daily-habits',
    slug: 'clean-label-groceries-and-protein-tracking-shape-daily-routines',
    title: 'Clean-Label Pantries and Mindful Tracking Reshape Everyday Urban Routines',
    excerpt:
      'More households are reading ingredient panels closely, trading ultra-processed snacks for simpler daily meals and steady sleep habits.',
    content: `Everyday wellness in Indian cities has moved decisively beyond January gym pledges. Grocery apps and neighborhood stores alike report surging interest in short ingredient lists, roasted snacks with meaningful protein, and beverages free of excessive added sugar.

Alongside pantry swaps, simple weekly rhythms—consistent sleep windows, midday walking breaks, and tech-free Sunday mornings—are outlasting rigid extreme challenges.

Behavioral coaches suggest that tracking a single habit gently, rather than measuring every minute of the day, leads to far more sustainable lifestyle improvements into the new year.`,
    category: 'lifestyle',
    coverImage: NEWS_MEDIA.lifestyleLiving,
    coverCaption: 'Calm daily rituals at home are gaining popularity over fast-paced trend cycles.',
    authorName: 'Nandini Rao',
    authorRole: 'Lifestyle & Design Editor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '24 Dec 2026',
    createdAtMs: 1798180000000,
    updatedAtMs: 1798180000000,
    isSeedPreview: true,
  },

  // ENTERTAINMENT (2)
  {
    id: 'ent-cinema-ott-2026-shifts',
    slug: 'how-sharp-writing-and-audience-reviews-remade-cinema-in-2026',
    title: 'How Sharp Writing and Word-of-Mouth Reviews Remade Indian Cinema and OTT in 2026',
    excerpt:
      'Big-screen spectacles kept multiplexes busy while regional crime dramas and grounded slice-of-life stories powered streaming loyalty.',
    content: `The entertainment calendar of 2026 underscored a decisive truth for studios and streaming platforms alike: packaging alone no longer guarantees opening-weekend success. Instant audience reactions across digital feeds can lift a modest, sharply written film within hours—or cool hype around a bloated release just as fast.

While theatrical exhibitors still leaned on large-scale event cinema built for shared big-screen viewing, OTT platforms pivoted away from buying high-volume catalogs toward tighter slates of regional thrillers, investigative docu-series, and intimate character dramas.

Critics point to growing audience appetite for unfamiliar backdrops across Malayalam, Tamil, Marathi, Bengali, and independent Hindi storytelling as the healthiest creative signal heading into 2027.`,
    category: 'entertainment',
    coverImage: NEWS_MEDIA.entertainmentCinema,
    coverCaption: 'Festival screenings and independent releases drew vocal word-of-mouth audiences throughout 2026.',
    authorName: 'Aarav Chatterjee',
    authorRole: 'Culture & Entertainment',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798346000000,
    updatedAtMs: 1798346000000,
    isSeedPreview: true,
  },
  {
    id: 'ent-year-end-festival-watchlist',
    slug: 'winter-film-festivals-spotlight-regional-storytellers',
    title: 'Winter Film Festivals Put Spotlight on Debut Directors and Restored Classics',
    excerpt:
      'Packed auditoriums in southern and western India celebrate slow-burn dramas, archival restorations, and live score screenings.',
    content: `From coastal art-house theaters to multiplex retrospectives, India’s winter festival season has drawn unusually strong younger attendance drawn to restored classics, debut features, and post-screening Q&A conversations.

Programmers note that communal viewing without constant phone notifications is regaining appeal among cinephiles tired of endless scrolling through home-screen thumbnails.

Several acclaimed festival titles are slated for staggered theatrical and digital releases during the first quarter of 2027.`,
    category: 'entertainment',
    coverImage: NEWS_MEDIA.entertainmentCinema,
    coverCaption: 'Independent cinema halls remain vibrant meeting places for festival audiences.',
    authorName: 'Aarav Chatterjee',
    authorRole: 'Culture & Entertainment',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '24 Dec 2026',
    createdAtMs: 1798170000000,
    updatedAtMs: 1798170000000,
    isSeedPreview: true,
  },

  // FOOD (2)
  {
    id: 'food-hyper-regional-indian-menus',
    slug: 'hyper-regional-cuisines-and-swicy-flavors-lead-indian-dining',
    title: 'Hyper-Regional Menus and Artisanal Indian Ingredients Redefine Dining Out',
    excerpt:
      'Chefs trade generic pan-Indian checklists for Himalayan comfort plates, Northeast ferments, single-origin cacao, and bright sweet-spicy pairings.',
    content: `Across contemporary Indian dining rooms, the broad label of "pan-Indian cuisine" is giving way to far more specific regional storytelling. Diners are seeking out high-altitude Ladakhi broths, smoked and fermented Northeast Indian condiments, coastal Konkan plates, and heirloom millets cooked with modern precision.

Flavor menus also show a clear tilt toward "swicy" combinations—balancing jaggery, honey, or kokum sweetness with bold Coorg black pepper, Andhra chili, or roasted garlic heat.

Equally notable is kitchen transparency. With guests paying closer attention to sourcing and hygiene, restaurants are proudly naming homegrown cheese makers, local mushroom farms, and estate coffee roasters right on their menus.`,
    category: 'food',
    coverImage: NEWS_MEDIA.foodCulinary,
    coverCaption: 'Seasonal vegetables, artisanal flatbreads, and brass tableware celebrating regional kitchens.',
    authorName: 'Divya Krishnan',
    authorRole: 'Food & Culinary Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798343000000,
    updatedAtMs: 1798343000000,
    isSeedPreview: true,
  },
  {
    id: 'food-nostalgic-functional-drinks',
    slug: 'kokum-jeera-and-functional-snacks-transform-indian-shelves',
    title: 'From Sparkling Kokum to Protein Namkeen, Nostalgic Flavors Get a Lighter Upgrade',
    excerpt:
      'Beverage makers and family snack brands modernize classic coolers and tea-time staples for health-conscious everyday shoppers.',
    content: `Supermarket beverage coolers and neighborhood cafes are rediscovering classic Indian flavors—jeera water, spiced buttermilk, tender coconut infusions, and tart kokum—packaged in low-sugar sparkling formats that compete easily with global sodas.

In the snack aisle, crunchy nostalgic favorites like roasted makhana, chana, and spiced puffs are increasingly fortified with plant protein and baked rather than deep-fried.

Culinary historians note that the strongest hits succeed not by hiding tradition, but by keeping familiar comfort tastes intact with lighter modern execution.`,
    category: 'food',
    coverImage: NEWS_MEDIA.foodCulinary,
    coverCaption: 'Everyday regional staples continue to inspire modern kitchens and pantries.',
    authorName: 'Divya Krishnan',
    authorRole: 'Food & Culinary Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '24 Dec 2026',
    createdAtMs: 1798160000000,
    updatedAtMs: 1798160000000,
    isSeedPreview: true,
  },

  // HEALTH (2)
  {
    id: 'hlth-precision-oncology-food-medicine',
    slug: 'precision-immunotherapy-and-food-as-medicine-lead-2026-health',
    title: 'Precision Cancer Immunotherapy and Food-as-Medicine Pilots Mark a Defining Year in Health',
    excerpt:
      'Clinicians celebrate targeted oncology breakthroughs alongside growing hospital programs pairing nutrition plans with chronic disease care.',
    content: `Medical researchers looking back across 2026 highlight a sharp acceleration in precision care—especially therapies that recruit the body’s own immune system to target stubborn cancers with lower collateral toxicity.

Expanded immunotherapy regimens have allowed selected patients with specific rectal cancers to achieve remission without aggressive chemotherapy or surgery, while personalized mRNA cancer vaccine trials reported encouraging declines in melanoma recurrence risk.

Equally influential in everyday clinics is the "Food as Medicine" movement. Major health organizations and public programs increasingly treat tailored produce prescriptions and whole-food dietary support as structured tools alongside conventional medication for diabetes and cardiovascular health.`,
    category: 'health',
    coverImage: NEWS_MEDIA.healthWellness,
    coverCaption: 'Preventive care, daylight movement, and daily nutrition anchor modern wellness thinking.',
    authorName: 'Dr. Arvind Subramanian',
    authorRole: 'Health & Science Contributor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 5,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798339000000,
    updatedAtMs: 1798339000000,
    isSeedPreview: true,
  },
  {
    id: 'hlth-preventive-biomarkers-sleep',
    slug: 'preventive-diagnostics-and-sleep-health-gain-momentum',
    title: 'Preventive Bloodwork and Metabolic Monitoring Move Into Mainstream Indian Healthcare',
    excerpt:
      'Patients increasingly schedule early vitamin, insulin-resistance, and heart-risk screenings while clinicians stress supervised medication use.',
    content: `Diagnostic networks across India report steady growth in preventive health packages focused on long-term healthspan rather than reactive sick-care visits. Younger adults are checking HbA1c, vitamin D, lipid subfractions, and inflammation markers years earlier than previous generations.

At the same time, doctors emphasize medical supervision around widely discussed GLP-1 metabolic treatments, urging patients to combine prescribed therapies with resistance exercise and adequate protein intake rather than chasing unsupervised shortcuts.

Experts agree that basics remain irreplaceable: seven to eight hours of consistent sleep, brisk daily walking, and minimally processed meals deliver compounding health returns at every age.`,
    category: 'health',
    coverImage: NEWS_MEDIA.healthWellness,
    coverCaption: 'Consistent rest, hydration, and light morning stretching remain core pillars of healthspan.',
    authorName: 'Dr. Arvind Subramanian',
    authorRole: 'Health & Science Contributor',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '23 Dec 2026',
    createdAtMs: 1798120000000,
    updatedAtMs: 1798120000000,
    isSeedPreview: true,
  },

  // TRAVEL (2)
  {
    id: 'trv-slow-travel-western-ghats',
    slug: 'slow-road-trips-and-misty-western-ghats-lead-winter-travel',
    title: 'Slow Road Trips and Misty Western Ghats Estates Top India’s Winter Travel Maps',
    excerpt:
      'Travelers swap rushed monument checklists for scenic hill drives, estate homestays, independent bookshops, and regional breakfast trails.',
    content: `Winter travel across southern and western India is leaning decisively toward slower pacing. Rather than packing five attractions into a single hurried afternoon, road-trippers are spending unhurried weekends inside mist-wrapped coffee and tea estates across Coorg, Chikmagalur, Munnar, and the Nilgiris.

Boutique homestays report higher demand for early-morning estate walks, wood-fired regional dinners, and quiet reading verandas with dependable daylight rather than noisy resort schedules.

Destination planners say off-peak weekday trips between January and March offer calmer ridge roads, crisp sunrise skies, and warmer connections with local artisans and growers.`,
    category: 'travel',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Golden sunrise over mist-draped Western Ghats tea estates in southern India.',
    authorName: 'Tanvi Joshi',
    authorRole: 'Travel & Journeys Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798336000000,
    updatedAtMs: 1798336000000,
    isSeedPreview: true,
  },
  {
    id: 'trv-snack-tourism-heritage-walks',
    slug: 'culinary-street-trails-and-neighborhood-walks-grow-in-2026',
    title: 'How Culinary Street Trails and Atmospheric Neighborhood Walks Are Driving Domestic Trips',
    excerpt:
      'From Old Delhi breakfast alleys to coastal bakeries, food-first itineraries have become one of India’s fastest-growing weekend escapes.',
    content: `Short weekend getaways are increasingly mapped around meals rather than hotel pools. Dedicated culinary itineraries—guiding visitors through Old Delhi winter specialties, Ahmedabad night markets, Kolkata heritage sweet shops, and Mysuru coffee roasters—are drawing solo travelers and families alike.

Local walking guides note that early-morning tours reveal a gentler side of historic quarters, blending architecture, family recipes passed across generations, and unhurried storytelling.

For travelers planning 2027 escapes, checking local harvest seasons and regional festivals turns an ordinary weekend trip into a deeply memorable cultural journey.`,
    category: 'travel',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Scenic hill routes and food-led weekend loops continue to grow in popularity.',
    authorName: 'Tanvi Joshi',
    authorRole: 'Travel & Journeys Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '23 Dec 2026',
    createdAtMs: 1798100000000,
    updatedAtMs: 1798100000000,
    isSeedPreview: true,
  },

  // BLOG & OPINION (2)
  {
    id: 'blg-welcome-expanded-buzyindia',
    slug: 'inside-the-new-buzyindia-news-culture-and-daily-living',
    title: 'Editor’s Note: Why BuzyIndia Now Brings News, Culture, Food, Health, and Travel Together',
    excerpt:
      'Good daily reading spans more than market tickers and politics—here is our blueprint for clear, grounded journalism and independent blogging.',
    content: `Most people’s days are not neatly divided into a single subject. You might check the Nifty opening and policy headlines at breakfast, read about a regional film or cricket finale at lunch, and look up a calm weekend drive or wholesome dinner recipe by evening.

That is why we expanded BuzyIndia beyond fast bulletins into eleven curated desks spanning Current Affairs, Financial News, Politics, World, Sports, Lifestyle, Entertainment, Food, Health, Travel, and Blog & Opinion.

We also stepped back from noisy "breaking" banners that turn every minor alert into an emergency. Instead, every story aims to stay clear, well-edited, and respectful of your reading time.

Whether you stop by for five minutes in the morning or linger over a weekend essay, thank you for reading and helping shape this next chapter of BuzyIndia.`,
    category: 'blog',
    coverImage: NEWS_MEDIA.editorialBlog,
    coverCaption: 'Notes and morning editions from the BuzyIndia editorial desk.',
    authorName: 'Adarsha Editorial Desk',
    authorRole: 'Editor’s Note · Blog',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '27 Dec 2026',
    createdAtMs: 1798350000000,
    updatedAtMs: 1798350000000,
    isSeedPreview: true,
  },
  {
    id: 'blg-year-end-finance-checklist',
    slug: 'five-calm-moves-for-your-year-end-personal-finance-checklist',
    title: 'Five Calm Moves for Your Year-End Personal Finance and Tax Checklist',
    excerpt:
      'From emergency reserves to checking nominee records and health coverage, a practical notebook before the calendar turns to 2027.',
    content: `Year-end financial housekeeping rarely requires dramatic trades. More often, households gain the largest peace of mind from reviewing quiet fundamentals that drift during busy months.

Start by checking your emergency reserve: keeping six months of essential living expenses in liquid, low-volatility instruments prevents forced selling during unexpected medical or career transitions.

Second, inspect your equity-to-debt split. Gentle rebalancing keeps your portfolio aligned with real goals rather than recent market headlines.

Third, review family health insurance cover alongside rising hospital costs, and confirm nominee records across bank accounts, provident funds, and mutual fund folios before January begins.`,
    category: 'blog',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'Measured annual planning outlasts reactive market swings.',
    authorName: 'Rohan Kulkarni',
    authorRole: 'Personal Finance Column',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '25 Dec 2026',
    createdAtMs: 1798218000000,
    updatedAtMs: 1798218000000,
    isSeedPreview: true,
  },
];

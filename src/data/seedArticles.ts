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
  // === 31 DEC 2026 YEAR-END EDITION (11 — 1 per desk) ===
  {
    id: 'cur-jk-avalanche-relief-2026',
    slug: 'bandipora-avalanches-pm-relief-iaf-supplies-dec-2026',
    title: 'Severe Winter Avalanches Hit J&K’s Bandipora; PM Announces Relief as IAF Drops Supplies',
    excerpt:
      'Deadly avalanches in Jammu & Kashmir and heavy snow alerts in Himachal’s Lahaul-Spiti prompted emergency air-drops and PMNRF aid on New Year’s Eve.',
    content: `Emergency teams and the Indian Air Force stepped up winter relief operations across northern India on December 31 after deadly avalanches struck the Bandipora district of Jammu and Kashmir alongside severe snowfall alerts in neighboring hill states.

Prime Minister Narendra Modi expressed deep anguish over the loss of lives in the Bandipora avalanches and announced ex-gratia assistance of ₹2 lakh from the Prime Minister’s National Relief Fund (PMNRF) for the next of kin of each deceased victim, along with ₹50,000 for those injured.

With highway corridors blocked by fresh snow in Himachal Pradesh’s Lahaul-Spiti under red alerts, Indian Air Force aircraft carried out supply drops to isolated pockets across Kashmir and Ladakh.

Meanwhile, authorities in major metropolitan centers prepared for heavy New Year’s Eve crowds, with Delhi Metro extending last-train services until 1 AM to ensure safe late-night dispersal.`,
    category: 'current',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Winter weather disruptions prompted emergency relief operations across high-altitude Himalayan districts.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'National Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: true,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798720000000,
    updatedAtMs: 1798720000000,
    isSeedPreview: true,
  },
  {
    id: 'fin-sensex-nifty-2026-close',
    slug: 'sensex-rebounds-703-points-dec-31-2026-year-end-wrap',
    title: 'Sensex Jumps 703 Points on Year-End Rebound, Yet 2026 Ends Decade-Long Winning Streak',
    excerpt:
      'Benchmarks rallied on December 31 to close at 82,249 and 25,310, though full-year declines of over 3% snapped a streak dating back to 2015.',
    content: `Indian equity benchmarks closed the final trading session of 2026 on a firm note, snapping a two-day slide as value buying lifted banking, metal, auto, and IT heavyweights on December 31.

The BSE Sensex climbed 702.77 points, or 0.86 percent, to finish the year at 82,249.19, while the Nifty 50 gained 231.25 points, or 0.92 percent, to settle at 25,309.90. Gains followed a sharp December 30 pullback driven by global cues and caution over U.S. Federal Reserve rate expectations.

Despite the late bounce, calendar year 2026 ended in negative territory—with the Sensex down roughly 3.48 percent and the Nifty lower by about 3.13 percent—bringing an end to Indian equities’ decade-long streak of consecutive annual gains stretching back to 2015.

In its December 30 Financial Stability Report, the Reserve Bank of India noted that domestic banks remain resilient with gross NPAs at a multi-decade low of 1.6 percent as of September 2026, while flagging the need to monitor rising household debt, gold loan stress, and AI-era cyber risks.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'Value buying across banking and metal counters lifted benchmarks on the final trading day of 2026.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Markets & Economy Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798719000000,
    updatedAtMs: 1798719000000,
    isSeedPreview: true,
  },
  {
    id: 'pol-delimitation-commission-row-2026',
    slug: 'opposition-objects-cec-inclusion-delimitation-commission-2026',
    title: 'Opposition Criticises Inclusion of CEC in Newly Constituted Delimitation Commission',
    excerpt:
      'Following a Law Ministry notification naming Justice Satish Chandra Sharma (Retd) as chair, Congress leaders questioned the neutrality of the redrawing panel.',
    content: `A fresh political debate erupted in New Delhi on December 30–31 after the Ministry of Law and Justice notified a newly constituted Delimitation Commission chaired by retired Supreme Court judge Justice Satish Chandra Sharma.

Opposition leaders sharply objected to the inclusion of Chief Election Commissioner Gyanesh Kumar as an ex officio member of the commission tasked with reviewing constituency boundaries under the Delimitation Act.

Congress President Mallikarjun Kharge and Leader of Opposition in the Lok Sabha Rahul Gandhi argued that placing the head of the Election Commission inside the panel raises concerns about institutional independence during future boundary revisions.

Separately, regional parties urged External Affairs Minister S. Jaishankar to pursue swift diplomatic repatriation for Indian fishermen apprehended by Sri Lankan authorities in separate December 30 incidents.`,
    category: 'politics',
    coverImage: NEWS_MEDIA.indiaParliament,
    coverCaption: 'Institutional independence and electoral boundary reviews dominate year-end political debate.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Political Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798718000000,
    updatedAtMs: 1798718000000,
    isSeedPreview: true,
  },
  {
    id: 'wld-ukraine-pow-swap-un-transition-2026',
    slug: 'russia-ukraine-350-prisoner-swap-un-guterres-exit-dec-2026',
    title: 'Russia and Ukraine Swap 350 Prisoners Each Ahead of New Year Truce as Guterres Exits UN',
    excerpt:
      'The major detainee exchange took place hours before a temporary two-day ceasefire, closing a dramatic year marked by leadership shifts at the United Nations.',
    content: `Russia and Ukraine completed a major prisoner-of-war swap on December 30–31, exchanging 350 detainees each just hours before a scheduled two-day temporary New Year ceasefire took effect.

The exchange offered a brief humanitarian pause following heavy aerial strikes that damaged infrastructure and caused civilian casualties in Kyiv and other regions earlier in the week.

At United Nations headquarters in New York, Secretary-General António Guterres formally concluded his ten-year tenure on December 30, with Catherine Pollard stepping in as caretaker head amid Security Council deadlocks over a permanent successor.

Elsewhere in global diplomacy, the United States completed its formal withdrawal from UNESCO, leaving behind unpaid dues exceeding $757 million, while Canadian and U.S. officials traded calls pressing for de-escalation following military strikes in Havana.`,
    category: 'world',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'Multilateral diplomacy enters 2027 facing major transitions at the United Nations and beyond.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'World Affairs Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798717000000,
    updatedAtMs: 1798717000000,
    isSeedPreview: true,
  },
  {
    id: 'spt-ishan-abhishek-t20i-2026-records',
    slug: 'ishan-kishan-abhishek-sharma-top-2026-t20i-run-charts',
    title: 'Ishan Kishan and Abhishek Sharma Finish 2026 Atop Global T20I Run Charts',
    excerpt:
      'India dominated white-ball records in 2026 even as the women’s side concluded a 2-1 T20I series loss in South Africa ahead of February’s Champions Trophy.',
    content: `Indian batters closed out 2026 firmly atop men’s international T20 cricket, led by Ishan Kishan’s record-breaking calendar year haul of 1,358 runs across 40 innings—surpassing the previous Full Member mark of 1,326 runs set in 2021.

Right behind him, Abhishek Sharma finished second worldwide with 1,209 T20I runs at an astonishing strike rate of 204.91, striking 91 sixes for the highest annual total by a Full Member batter. Overall, five Indian batters ranked among the year’s top seven run-scorers.

In women’s cricket, India fell 2-1 in their T20I series against South Africa on December 30 after posting 134/7 in Potchefstroom—key preparation ahead of the inaugural ICC Women’s Champions Trophy hosted in India in February 2027.

Attention now shifts directly to 2027’s opening fixtures, with Zimbabwe’s white-ball tour of India beginning January 3 at Eden Gardens in Kolkata.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'India’s white-ball firepower capped a historic statistical year heading into 2027 fixtures.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Sports Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798716500000,
    updatedAtMs: 1798716500000,
    isSeedPreview: true,
  },
  {
    id: 'lif-independent-craft-2027',
    slug: 'indian-fashion-lifestyle-turn-to-independent-craft-2027',
    title: 'Beyond Viral Collabs: Why Indian Lifestyle and Design Favor Independent Craft Entering 2027',
    excerpt:
      'Designers and readers alike are pushing back against gimmick collaborations in favor of native textiles, quiet interiors, and slower everyday habits.',
    content: `As 2026 winds down, a quiet reset is underway across India’s fashion studios, home design circles, and cultural calendars: exhaustion with hyper-viral brand collaborations and performative aesthetic trends.

Independent labels working directly with indigenous weaves, handloom clusters, and natural materials are gaining stronger word-of-mouth support from buyers tired of logo-heavy drops engineered strictly for social feeds.

The same preference shows up in daily living—less cluttered homes, fewer impulsive online purchases, and renewed appreciation for durable craftsmanship meant to age gracefully over years rather than weeks.`,
    category: 'lifestyle',
    coverImage: NEWS_MEDIA.lifestyleLiving,
    coverCaption: 'Smaller craft-led studios and understated interiors define India’s design mood for 2027.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Lifestyle Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798716000000,
    updatedAtMs: 1798716000000,
    isSeedPreview: true,
  },
  {
    id: 'ent-bollywood-ott-2026-review',
    slug: 'bollywood-franchises-and-regional-ott-shift-2026-year-end',
    title: 'Spectacle Meets Fatigue: What 2026’s Box Office and Streaming Boom Mean for 2027',
    excerpt:
      'While tentpole epics and sequels drew big theatrical numbers, Indian audiences increasingly split watchlists across regional hits and tighter OTT dramas.',
    content: `Hindi cinema closed 2026 balancing commercial scale with creative scrutiny. Franchise sequels, mythological epics, and star-led tentpoles drove major box office headlines, yet critics noted growing viewer fatigue around predictable formulas.

At the same time, streaming platforms underscored how decentralized Indian entertainment has become. Tamil, Telugu, Malayalam, and Punjabi releases captured nationwide audiences alongside taut courtroom series, crime thrillers, and unscripted comedy formats.

Heading into 2027, filmmakers face a clear takeaway: spectacle opens weekends, but original writing keeps audiences talking long after the credits roll.`,
    category: 'entertainment',
    coverImage: NEWS_MEDIA.entertainmentCinema,
    coverCaption: 'Original storytelling and regional cinema reshaped Indian watchlists across 2026.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Entertainment Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798715800000,
    updatedAtMs: 1798715800000,
    isSeedPreview: true,
  },
  {
    id: 'fod-himalayan-makhana-trends-2026',
    slug: 'india-food-trends-reject-gimmicks-himalayan-makhana-2027',
    title: 'Chefs Call Time on Food Gimmicks as Himalayan Menus and Makhana Lead Indian Kitchens',
    excerpt:
      'Diners are leaving behind smoke-filled cocktails and forced truffle oil, embracing ingredient-first Northeast dishes, millets, and everyday foxnuts.',
    content: `Ask chefs and food writers across India what deserves to stay behind in 2026, and the answer is surprisingly united: truffle oil poured over classic dishes, theatrical smoke clouds, and awkward “protein-ified” versions of traditional snacks.

Taking their place on menus heading into 2027 are hyper-regional plates built on honest local sourcing—particularly elevated Himalayan and Northeast Indian cuisines highlighting fermented broths, wild herbs, and seasonal produce.

At home, grocery baskets tell a parallel story. Roasted makhana (foxnuts) has firmly overtaken conventional fried chips in urban pantries, joined by everyday millets such as ragi, bajra, and jowar.`,
    category: 'food',
    coverImage: NEWS_MEDIA.foodCulinary,
    coverCaption: 'Ingredient-led regional dishes and traditional grains anchor India’s year-end dining table.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Food Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798715500000,
    updatedAtMs: 1798715500000,
    isSeedPreview: true,
  },
  {
    id: 'hlt-cancer-drug-cap-wellness-2027',
    slug: 'anti-cancer-drug-margin-cap-preventive-health-2027',
    title: 'Anti-Cancer Drug Margins Capped at 30% as Preventive Wellness Gains Ground for 2027',
    excerpt:
      'Lower oncology trade margins ease costs for families while personalized sleep, gut health, and doctor-guided nutrition replace generic health fads.',
    content: `Policy changes and everyday habits aligned around affordability and prevention as 2026 drew to a close, led by trade margin rationalization capping anti-cancer drug margins at 30 percent to ease financial pressure on patients and caregivers.

On the consumer side, clinicians report steady growth in routine blood screenings, structured sleep hygiene, and gut-health nutrition—moving well past one-size-fits-all detoxes toward measurable, long-term health maintenance.

Entering 2027, health literacy in India is increasingly practical: consistent walking, strength training, balanced regional diets, and earlier diagnosis of chronic conditions.`,
    category: 'health',
    coverImage: NEWS_MEDIA.healthWellness,
    coverCaption: 'Affordable care and evidence-based preventive routines lead India’s 2027 health priorities.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Health Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798715200000,
    updatedAtMs: 1798715200000,
    isSeedPreview: true,
  },
  {
    id: 'trv-wellness-silent-retreats-2027',
    slug: 'wellness-travel-silent-retreats-digital-detox-india-2027',
    title: 'Silent Retreats and ‘Gymcations’ Replace New Year Party Trips Across India Entering 2027',
    excerpt:
      'Searches for wellness travel jumped 1,600% as Indian travelers trade noisy countdown crowds for off-grid nature breaks in Rishikesh, Kerala, and Mulshi.',
    content: `Instead of crowded club countdowns, thousands of Indian travelers are ringing in 2027 with quieter, restorative breaks designed to reset mind and body after a demanding year.

Search trend data heading into New Year 2027 highlights a massive 1,600 percent surge in queries for “wellness travel India,” alongside a 950 percent rise in fitness-focused trips and a 150 percent jump in interest for silent retreats.

Short three-to-four-day micro-holidays are leading bookings, allowing busy professionals to unplug at limited-Wi-Fi eco-stays in Mulshi, Dehradun, Rishikesh, and traditional Ayurvedic centers in Kerala without taking extended leave.`,
    category: 'travel',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Quiet nature retreats and short wellness escapes lead India’s New Year 2027 travel bookings.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Travel Desk',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798715000000,
    updatedAtMs: 1798715000000,
    isSeedPreview: true,
  },
  {
    id: 'blg-closing-2026-ledger',
    slug: 'closing-the-2026-ledger-calm-news-entering-2027',
    title: 'Closing the 2026 Ledger: Quiet Lessons From a Fast, Noisy Year',
    excerpt:
      'As BuzyIndia steps into 2027 across 11 desks, a brief note on why clear facts, privacy, and unhurried reading matter more than ever.',
    content: `Every December 31 invites a familiar rush of highlight reels, hot takes, and bold predictions. Yet looking back across 2026, the stories that lingered longest were rarely the loudest ones.

They were the reminders that institutions matter, that human privacy deserves respect even for public figures, that markets reward patience over panic, and that everyday choices—how we eat, travel, rest, and pay attention—shape a life far more than whatever trends for twelve hours.

Entering 2027, our promise at BuzyIndia stays simple: clear reporting across all 11 desks, fewer distractions, and calm pages built to respect your time.`,
    category: 'blog',
    coverImage: NEWS_MEDIA.editorialBlog,
    coverCaption: 'Looking ahead to 2027 with calm, factual daily reporting across 11 desks.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Editorial Note',
    authorId: 'buzyindia-editorial',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: 1798714800000,
    updatedAtMs: 1798714800000,
    isSeedPreview: true,
  },

  // === EARLIER ARCHIVE (23 stories — 25–27 Dec 2026) ===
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
    isTrending: false,
    isFeatured: false,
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

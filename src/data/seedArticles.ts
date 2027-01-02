import { NEWS_MEDIA } from '../assets/media';
import type { ArticleRecord } from '../types/news';

/**
 * Legacy seed IDs removed from Firestore automatically when the editor clicks
 * "Sync Latest Edition" inside Newsroom Studio (/studio).
 */
export const LEGACY_SEED_IDS = [
  // v1 starter docs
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
  // v2–v5 older Dec 2026 edition docs (replaced by 01 Jan 2027 edition)
  'cur-jk-avalanche-relief-2026',
  'fin-sensex-nifty-2026-close',
  'pol-delimitation-commission-row-2026',
  'wld-ukraine-pow-swap-un-transition-2026',
  'spt-ishan-abhishek-t20i-2026-records',
  'lif-independent-craft-2027',
  'ent-bollywood-ott-2026-review',
  'fod-himalayan-makhana-trends-2026',
  'hlt-cancer-drug-cap-wellness-2027',
  'trv-wellness-silent-retreats-2027',
  'blg-closing-2026-ledger',
  'cur-chief-secretaries-2026',
  'cur-online-safety-it-act',
  'fin-nifty-rbi-year-end-2026',
  'fin-india-uk-dialogue-exports',
  'pol-karnataka-state-symbols-bill',
  'pol-anti-doping-and-pesa',
  'wld-india-canada-fta-osce',
  'wld-osce-vienna-unsc-maritime',
  'spt-virat-kohli-kabini-privacy-2026',
  'spt-india-sri-lanka-t20i',
  'spt-aiff-domestic-football-2026',
  'lif-quiet-luxury-urban-india',
  'lif-data-driven-daily-habits',
  'ent-cinema-ott-2026-shifts',
  'ent-year-end-festival-watchlist',
  'food-hyper-regional-indian-menus',
  'food-nostalgic-functional-drinks',
  'hlth-precision-oncology-food-medicine',
  'hlth-preventive-biomarkers-sleep',
  'trv-slow-travel-western-ghats',
  'trv-snack-tourism-heritage-walks',
  'blg-welcome-expanded-buzyindia',
  'blg-year-end-finance-checklist',
];

const JAN_2_PM_2027 = new Date('2027-01-02T19:00:00+05:30').getTime();
const JAN_2_2027 = new Date('2027-01-02T09:00:00+05:30').getTime();
const JAN_1_2027 = new Date('2027-01-01T08:00:00+05:30').getTime();
const HOUR = 60 * 60 * 1000;

export const SEED_ARTICLES: ArticleRecord[] = [
  // === 02 JAN 2027 LATEST EDITION ===
  {
    id: 'wld-us-israel-iran-strikes-jan-2027',
    slug: 'us-israel-iran-strikes-irgc-retaliation-gulf-airspace-jan-2027',
    title: 'US & Israel Strike Iran Nuclear Sites; Conflicting Claims Over Khamenei as Regional Toll Mounts',
    excerpt:
      'Joint operations hit Tehran, Mashhad, Natanz, and Fordow; Iranian state TV confirmed Saeed Jalili and Ali Bagheri Kani were killed, with no ceasefire in sight.',
    content: `The conflict between the United States, Israel, and Iran escalated sharply through January 2, 2027, as joint aerial and missile strikes — designated Operation Covenant of Truth by the US and Operation True Alliance by Israel — targeted military command centres, nuclear infrastructure, and senior leadership sites across Tehran, Mashhad, and Kermanshah.

Iranian state television confirmed that the Natanz enrichment facility and infrastructure near the Fordow plant were struck again. Separately, the US military confirmed deploying a GBU-43/B Massive Ordnance Air Blast (MOAB) against an Islamic Revolutionary Guard Corps (IRGC) facility.

Conflicting reports surrounded Iran’s Supreme Leader, Mojtaba Khamenei, following the underground compound strike in Mashhad. Israeli officials cited strong indications he may have been killed, while US President Donald Trump estimated a “50-50, maybe 70-30” chance pending 24-to-48-hour intelligence verification. Iranian state media and Foreign Minister Abbas Araghchi denied the claims, insisting Khamenei survived.

Iranian state television did confirm the deaths of two senior security officials: former chief nuclear negotiator Saeed Jalili and Deputy Secretary of the Supreme National Security Council Ali Bagheri Kani. Across dozens of struck provinces, Iranian officials reported nearly 100 deaths alongside injuries to civilians and military personnel.

In response, Iran and regional proxies fired ballistic-missile salvos toward Israel — triggering air-raid sirens in Tel Aviv and Haifa — and targeted sites across Gulf states, while the IRGC warned of prolonged disruption in the Strait of Hormuz.

No ceasefire appears imminent. President Trump and Israeli Prime Minister Gadi Eisenkot both signaled the campaign could extend further, while the UK distanced itself from renewed offensive operations and evacuated remaining embassy staff from Iran. Major airlines including Air India continued rerouting or canceling services through affected airspace.`,
    category: 'world',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'Global diplomacy, energy transit, and Gulf aviation remain on high alert on January 2.',
    authorName: 'BuzyIndia World Desk',
    authorRole: 'International Affairs',
    authorId: 'seed',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: true,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027,
    updatedAtMs: JAN_2_PM_2027,
    isSeedPreview: true,
  },
  {
    id: 'cur-modi-ccs-west-asia-gurez-toll-jan-2027',
    slug: 'pm-modi-ccs-west-asia-gurez-avalanche-death-toll-72-jan-2027',
    title: 'PM Modi Chairs CCS Meeting on West Asia Crisis; J&K Avalanche Death Toll Rises to 72',
    excerpt:
      'Cabinet Committee on Security reviewed citizen safety and shipping risks as rescue teams battled snow across Gurez Valley, Ladakh, and Ganderbal.',
    content: `Prime Minister Narendra Modi chaired a high-level meeting of the Cabinet Committee on Security (CCS) on January 2 to assess the rapidly unfolding West Asia conflict following joint US and Israeli strikes on Iran. New Delhi voiced deep concern over regional stability and focused contingency planning on the safety of Indian citizens and seafarers, maritime trade security, and energy supply resilience — expressing readiness to support diplomatic peace efforts.

Domestically, tragic news came from Jammu and Kashmir’s Gurez Valley, where intensified rescue operations across Gurez, Ganderbal, and parts of Ladakh pushed the confirmed avalanche death toll to 72 as teams recovered additional bodies from heavy snow debris.

Meanwhile in New Delhi, families of young Indian men who traveled to Russia for civilian jobs — but allegedly ended up drawn into military service and lost contact — protested for a second straight day at Ramlila Maidan seeking urgent government intervention.`,
    category: 'current',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Security briefings in Delhi and Himalayan rescue efforts headlined India’s day.',
    authorName: 'BuzyIndia National Desk',
    authorRole: 'National Affairs',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027 - 15 * 60 * 1000,
    updatedAtMs: JAN_2_PM_2027 - 15 * 60 * 1000,
    isSeedPreview: true,
  },
  {
    id: 'spt-ind-vs-zim-odi-rohit-300-jan-2027',
    slug: 'india-vs-zimbabwe-1st-odi-eden-gardens-rohit-300th-match-jan-2027',
    title: 'India vs Zimbabwe 1st ODI Tomorrow at Eden Gardens: Shreyas Iyer Leads as Rohit Eyes 300th Cap',
    excerpt:
      'Zimbabwe’s first bilateral ODI tour of India in 24 years opens January 3 under VVS Laxman and Courtney Walsh, with Rohit Sharma set for a landmark outing.',
    content: `India opens its 2027 international cricket calendar tomorrow, January 3, with the first of three day-night ODIs against Zimbabwe at Eden Gardens in Kolkata (2:00 PM IST). The series marks Zimbabwe’s first bilateral ODI tour of India in 24 years and doubles as key preparation ahead of the 2027 ICC Men’s ODI World Cup co-hosted by Zimbabwe later this year.

With regular ODI captain Shubman Gill rested and head coach Gautam Gambhir focused on Border-Gavaskar Test preparations, Shreyas Iyer leads India under interim coach VVS Laxman. Zimbabwe, captained by Sikandar Raza, arrives under newly appointed head coach and West Indies pace great Courtney Walsh.

Senior opener Rohit Sharma is set to play his 300th ODI match in Kolkata alongside Virat Kohli, giving Eden Gardens a celebratory backdrop. After Kolkata, the series moves to Hyderabad (January 6) and concludes at Mumbai’s Wankhede Stadium (January 9).`,
    category: 'sports',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'Eden Gardens hosts the opening match of the three-ODI series on January 3.',
    authorName: 'BuzyIndia Sports Desk',
    authorRole: 'Cricket Desk',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027 - 30 * 60 * 1000,
    updatedAtMs: JAN_2_PM_2027 - 30 * 60 * 1000,
    isSeedPreview: true,
  },
  {
    id: 'pol-delhi-ucc-panel-rozgar-mela-jan-2027',
    slug: 'delhi-ucc-committee-ranjana-desai-71000-rozgar-mela-jan-2027',
    title: 'Delhi Forms UCC Panel Under Justice Ranjana Desai; 71,000+ Letters Issued at 21st Rozgar Mela',
    excerpt:
      'The national capital began a formal review of a Uniform Civil Code as the Centre rolled out new government jobs and ₹3,900 crore in hiring incentives.',
    content: `The Delhi government constituted a five-member expert committee on January 2 — headed by retired Supreme Court judge Justice Ranjana Prakash Desai — to examine the legal, social, and constitutional framework for potentially implementing a Uniform Civil Code (UCC) in the national capital.

In parallel, Prime Minister Narendra Modi distributed more than 71,000 appointment letters to newly inducted youth across central government departments during the 21st Rozgar Mela. Alongside the drive, roughly ₹3,900 crore in incentives was disbursed under the Pradhan Mantri Viksit Bharat Rozgar Yojana (PM-VBRY), supporting more than 1.6 million first-time private-sector employees.

On the political front, senior Congress leader and former Finance Minister P. Chidambaram sparked a sharp debate over the newly released MoSPI GDP back-series data, arguing the updated numbers challenge earlier political narratives comparing UPA-era and post-2014 growth rates.`,
    category: 'politics',
    coverImage: NEWS_MEDIA.indiaParliament,
    coverCaption: 'Governance, employment incentives, and economic-data debates marked January 2.',
    authorName: 'BuzyIndia Politics Desk',
    authorRole: 'Policy & Governance',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027 - 45 * 60 * 1000,
    updatedAtMs: JAN_2_PM_2027 - 45 * 60 * 1000,
    isSeedPreview: true,
  },
  {
    id: 'ent-dubai-attractions-closed-security-jan-2027',
    slug: 'dubai-global-village-parks-wild-wadi-closed-gulf-alerts-jan-2027',
    title: 'Dubai Temporarily Closes Global Village, Dubai Parks & Wild Wadi Amid Regional Security Alerts',
    excerpt:
      'Dubai Holding paused operations at three flagship tourist attractions until further notice following Gulf airspace and security disruptions.',
    content: `Tourism and entertainment operators across the Gulf moved into precautionary mode on January 2 following the sharp military escalation across Iran and neighbouring airspace corridors. Dubai Holding announced the immediate, temporary closure of three major attractions — Global Village, Dubai Parks and Resorts, and Wild Wadi Waterpark — until further notice.

Travellers holding flights or hotel bookings through Dubai and neighbouring transit hubs have been advised to check airline advisories directly before heading to airports as schedules remain fluid.

Meanwhile, industry outlook reports at the start of 2027 highlight how global streamers and Indian studios are accelerating AI-assisted localization, dubbing, and short-form vertical microdramas to keep production agile amid volatile cross-border schedules.`,
    category: 'entertainment',
    coverImage: NEWS_MEDIA.entertainmentCinema,
    coverCaption: 'Regional travel and live-attraction schedules reacted swiftly to Gulf security alerts.',
    authorName: 'BuzyIndia Culture Desk',
    authorRole: 'Entertainment & Travel',
    authorId: 'seed',
    readTimeMinutes: 2,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027 - 60 * 60 * 1000,
    updatedAtMs: JAN_2_PM_2027 - 60 * 60 * 1000,
    isSeedPreview: true,
  },
  {
    id: 'blg-sim-binding-big-tech-accountability-jan-2027',
    slug: 'india-sim-binding-rules-big-tech-online-harm-warning-jan-2027',
    title: 'New SIM-Binding Rules Take Effect as IT Minister Warns Big Tech on Online Harm',
    excerpt:
      'Ashwini Vaishnaw signaled strict financial and criminal accountability for platforms causing harm, while forecasting domestic messaging alternatives in 2027.',
    content: `Fresh digital compliance standards took effect across India as the new year opened, including updated SIM-binding requirements for messaging platforms aimed at curbing cyber fraud and impersonation scams.

Speaking on January 2, Union IT Minister Ashwini Vaishnaw warned major global tech companies that platforms causing online harm face strict financial and criminal consequences, stressing that citizen safety must sit ahead of corporate profit. He also forecast the rise of viable domestic Indian communication platforms by the end of 2027 as alternatives to global messaging apps.

Security researchers noted that the policy push lands right as enterprises brace for a new wave of agentic AI tools — capable of booking tickets, managing accounts, and executing transactions autonomously — creating both productivity gains and sharper cybersecurity risks across 2027.`,
    category: 'blog',
    coverImage: NEWS_MEDIA.editorialBlog,
    coverCaption: 'Online safety rules and agentic AI risks are setting India’s 2027 tech agenda.',
    authorName: 'BuzyIndia Tech Desk',
    authorRole: 'Policy & Technology',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_PM_2027 - 75 * 60 * 1000,
    updatedAtMs: JAN_2_PM_2027 - 75 * 60 * 1000,
    isSeedPreview: true,
  },
  {
    id: 'fin-hormuz-oil-shock-india-response-jan-2027',
    slug: 'strait-of-hormuz-oil-above-90-india-fuel-lpg-security-jan-2027',
    title: 'Strait of Hormuz Risks Push Oil Past $90: How India Is Cushioning Crude, LPG & Rupee Impact',
    excerpt:
      'With global shipping strained through the Gulf choke point, New Delhi is leaning on 40+ crude suppliers, US LPG cargoes, bypass pipelines, and strategic reserves.',
    content: `Renewed US-Israel-Iran military escalation has put global energy markets back on high alert, keeping the strategic Strait of Hormuz at the centre of supply-chain anxiety. Brent crude surged past $90 per barrel on supply-disruption fears, with energy analysts warning that a prolonged shipping blockade could test levels above $100.

Commercial tanker traffic through the Strait of Hormuz — one of the world’s busiest chokepoints for seaborne oil and liquefied natural gas (LNG) — had already faced heightened disruption and asymmetric pressure throughout December. For India, which imports nearly 90% of its crude requirements and historically routed a major share of LPG and LNG cargoes through Hormuz, higher crude prices directly pressure the import bill, the rupee, inflation, and oil-marketing company margins.

To insulate domestic fuel availability, New Delhi has accelerated a multi-layered energy security strategy:

• Supply diversification: Broadening crude imports across more than 40 countries while expanding non-Hormuz alternatives.
• Alternative LPG & LNG sourcing: Locking in alternative monthly shipments, including US-origin LPG and spot-market LNG cargoes, to offset Gulf deficits.
• Bypass infrastructure: Accessing crude routed through regional pipelines that skirt Hormuz, such as Saudi Arabia’s East-West Pipeline to the Red Sea and the UAE’s Abu Dhabi Crude Oil Pipeline to Fujairah, subject to available capacity.
• Reserves & domestic output: Drawing tactically on Strategic Petroleum Reserves (SPRs) and commercial storage while expanding domestic offshore exploration initiatives such as the Samudra Manthan programme through 2030–31.

Indian markets and aviation desks are closely tracking both freight insurance costs and weekend diplomatic signals ahead of Monday’s trading open.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'India’s diversified sourcing and reserves aim to soften global crude and shipping shocks.',
    authorName: 'BuzyIndia Markets Desk',
    authorRole: 'Energy & Macroeconomy',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '02 Jan 2027',
    createdAtMs: JAN_2_2027 - 1 * HOUR,
    updatedAtMs: JAN_2_2027 - 1 * HOUR,
    isSeedPreview: true,
  },
  // === 01 JAN 2027 FRESH EDITION (15 stories across all 11 desks) ===
  {
    id: 'fin-gst-december-2026-collection-2027',
    slug: 'december-2026-gst-collection-2-16-lakh-crore-month-wise-data-2027',
    title: 'December 2026 GST Collection Jumps 24% YoY to ₹2.16 Lakh Crore; 9-Month Tally Crosses ₹19.10 Lakh Crore',
    excerpt:
      'Provisional Finance Ministry data shows gross GST at ₹2,16,363 crore and net revenue at ₹1,74,568 crore in December 2026 — the sixth month this fiscal above ₹2 lakh crore.',
    content: `India’s gross Goods and Services Tax (GST) collection climbed 24.0% year-on-year in December 2026 to ₹2,16,363 crore, compared with ₹1,74,550 crore in December 2025, according to provisional figures released by the Ministry of Finance on January 1, 2027.

Gross domestic revenue rose 17.9% YoY to ₹1,44,476 crore, while import-related GST jumped 38.3% YoY to ₹71,887 crore. Total refunds surged 44.2% to ₹41,795 crore — comprising ₹26,791 crore in domestic refunds (+45.5%) and ₹15,003 crore in export-related refunds (+42.1%). After refunds, net GST collection stood at ₹1,74,568 crore, up 19.9% from ₹1,45,570 crore a year earlier.

For the first nine months of FY 2026–27 (April–December 2026), cumulative gross GST revenue reached ₹19,10,478 crore — up 15.8% over the corresponding period last year. December marked the sixth month in the current financial year to cross the ₹2 lakh crore threshold.

Month-wise gross GST collections across 2026:
• January 2026: ₹1,93,384 crore (+6.2% YoY)
• February 2026: ₹1,83,609 crore (+8.1% YoY)
• March 2026: ₹2,00,064 crore (+8.8% YoY)
• April 2026: ₹2,42,702 crore (+2.5% YoY)
• May 2026: ₹1,94,184 crore (-3.4% YoY, adjusted baseline)
• June 2026: ₹1,94,812 crore (+5.5% YoY)
• July 2026: ₹2,11,205 crore (+7.9% YoY)
• August 2026: ₹1,99,853 crore (+14.8% YoY)
• September 2026: ₹2,03,521 crore (+14.7% YoY)
• October 2026: ₹2,31,290 crore (+22.9% YoY)
• November 2026: ₹2,16,548 crore (+27.2% YoY)
• December 2026: ₹2,16,363 crore (+24.0% YoY)

Component-wise split for December 2026 stood at CGST ₹40,290 crore, SGST ₹48,294 crore, and IGST ₹1,27,779 crore (including imports).

Major state-wise domestic GST collections (pre-settlement, excluding import IGST):
• Maharashtra: ₹31,427 crore (+8% YoY)
• Karnataka: ₹14,507 crore (+21% YoY)
• Haryana: ₹12,168 crore (+29% YoY)
• Gujarat: ₹11,978 crore (+21% YoY)
• Tamil Nadu: ₹10,377 crore (+6% YoY)
• Uttar Pradesh: ₹9,505 crore (+31% YoY)
• Delhi: ₹6,529 crore (+18% YoY)
• Telangana: ₹6,006 crore (+33% YoY)
• West Bengal: ₹5,447 crore (+14% YoY)
• Odisha: ₹4,483 crore (+21% YoY)
• Rajasthan: ₹4,252 crore (+12% YoY)
• Madhya Pradesh: ₹3,877 crore (+40% YoY)
• Kerala: ₹3,126 crore (+14% YoY)
• Punjab: ₹2,723 crore (+45% YoY — highest % growth)

Andhra Pradesh also recorded an 18% YoY jump in domestic collections. Full interactive month-wise and state-wise tables are live on the Finance desk.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'View the full interactive month-wise GST table on the BuzyIndia Finance desk.',
    authorName: 'BuzyIndia Markets Desk',
    authorRole: 'Taxation & Economy',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 + 2 * HOUR,
    updatedAtMs: JAN_1_2027 + 2 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'cur-sudarshan-chakra-gdp-2027',
    slug: 'defence-clears-sudarshan-chakra-mospi-gdp-back-series-2027',
    title: 'Defence Ministry Clears ‘Sudarshan Chakra’ Missile Shield; Revised 2022–23 GDP Series Released',
    excerpt:
      'New Delhi opened 2027 with two landmark institutional milestones: indigenous air-defence clearance and an updated macroeconomic GDP baseline.',
    content: `India entered the new year with major approvals across national security and economic measurement. The Ministry of Defence cleared the indigenous ‘Sudarshan Chakra’ missile shield project, designed to strengthen multi-layered air defence coverage and deepen domestic aerospace manufacturing.

In parallel, the Ministry of Statistics and Programme Implementation (MoSPI) released its revised historical GDP back-series calibrated to the 2022–23 base year. Economists noted that the updated benchmark provides a cleaner framework for comparing long-term industrial, services, and digital-economy output against post-pandemic baselines.

Defence analysts said multi-year procurement clarity around Sudarshan Chakra gives domestic suppliers, electronics partners, and propulsion labs a stable production runway. Combined with updated national-accounts tracking, policymakers now head into the upcoming Union Budget cycle with fresher macroeconomic comparators and sharper strategic priorities.

Both announcements capped a busy transition from December 31 into January 1, setting the tone for India’s fiscal and security agenda in 2027.`,
    category: 'current',
    coverImage: NEWS_MEDIA.leadSummit,
    coverCaption: 'India’s policy calendar opens 2027 with defence modernization and revised economic benchmarks.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'National Affairs',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027,
    updatedAtMs: JAN_1_2027,
    isSeedPreview: true,
  },
  {
    id: 'fin-nifty-sensex-gold-silver-2027',
    slug: 'nifty-sensex-2026-close-top-stocks-gold-silver-returns-2027',
    title: 'Sensex & Nifty Close 2026 Down ~3.5%; Pharma Shines as IT, Gold & Silver Pull Back',
    excerpt:
      'Indian equities snapped a 10-year winning streak as Sensex ended at 82,253 and Nifty at 25,260, while gold and silver cooled sharply from early-2026 peaks.',
    content: `Indian equity benchmarks closed 2026 in negative territory, ending a decade-long winning streak under the weight of foreign institutional investor (FII) outflows, global interest-rate volatility, and crude swings. The BSE Sensex slipped roughly 3.6% to settle at 82,253.23, while the Nifty 50 eased 3.33% to finish at 25,259.50.

Beneath the flat-to-negative headline indices, stock dispersion was sharp. BSE Ltd. (+50.7% to +57.7%), Eternal Ltd. (+48.7% to +48.8%), Apollo Hospitals (+33.1% to +36%), Sun Pharmaceutical (+24.3% to +28.3%), Adani Ports (+26%), and ICICI Bank (+21%) led gainers. Nifty Pharma stood out as the year’s strongest sectoral index, jumping roughly 37% to 39%.

On the downside, Tata Motors Passenger Vehicles (-33.4%), Jio Financial Services (-33.1%), Infosys (-32.6% to -32.8%), ITC (-26.6%), Maruti Suzuki (-22.5% to -23.3%), Reliance Industries (-22%), and TCS (-21.8%) weighed on benchmarks. Nifty IT fell 15.87% and Nifty FMCG dropped 13.99% amid cautious overseas tech spending, AI-transition reassessment, and input-cost pressures.

Precious metals also swung dramatically after their historic 2025 bull run. On MCX, gold ended late December near ₹1.23–₹1.25 lakh per 10 grams — roughly 30% below January 2026 peaks and down 16% to 20% globally year-to-date. Silver experienced an even steeper reversal, correcting over 60% from spike highs before stabilizing near ₹1.47–₹1.50 lakh per kg. Even after the pullback, investors holding from 2024–2025 levels remain comfortably ahead.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.financialMarkets,
    coverCaption: 'Explore full index, stock, sector, and bullion tables on the Finance desk above.',
    authorName: 'BuzyIndia Markets Desk',
    authorRole: 'Markets & Economy',
    authorId: 'seed',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 1 * HOUR,
    updatedAtMs: JAN_1_2027 - 1 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'wld-la28-olympic-cricket-2027',
    slug: 'la28-olympics-cricket-qualification-india-australia-gb-sa-2027',
    title: 'Cricket Seals Historic LA28 Olympic Spots for India, Australia, Great Britain & South Africa',
    excerpt:
      'Based on the December 31, 2026 T20I rankings cutoff, four nations earned direct entry for cricket’s Olympic return after 128 years alongside hosts USA.',
    content: `Cricket officially locked in the headline qualifiers for its return to the Olympic Games at Los Angeles 2028 after a 128-year absence. Following the December 31, 2026 ICC T20I rankings cutoff, the ICC and IOC confirmed direct automatic qualification spots for India, Australia, Great Britain (via England), and South Africa, with the United States entering the men’s draw as host nation.

The cutoff turned late-2026 bilateral T20I series into decisive points battles, elevating the format’s competitive stakes well outside traditional World Cup cycles. For Indian cricket, direct Olympic entry ensures both men’s and women’s programmes can begin long-term 2028 preparation immediately.

In separate New Year Honours news, former New Zealand captain Kane Williamson was named to receive a knighthood, becoming only the second Blackcaps cricketer to earn the distinction.`,
    category: 'world',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'Los Angeles 2028 brings T20 cricket back to the Olympic programme after 128 years.',
    authorName: 'BuzyIndia World Desk',
    authorRole: 'Global Sports & Affairs',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 2 * HOUR,
    updatedAtMs: JAN_1_2027 - 2 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'spt-zimbabwe-tour-carlsen-blitz-2027',
    slug: 'zimbabwe-eden-gardens-tour-magnus-carlsen-10th-world-blitz-2027',
    title: 'Zimbabwe Trains at Eden Gardens for First India Tour in 24 Years; Carlsen Wins 10th Blitz Title',
    excerpt:
      'Ahead of the January 3 ODI opener in Kolkata, Zimbabwe wrapped New Year’s Eve prep as Magnus Carlsen claimed record chess gold in Istanbul.',
    content: `Zimbabwe’s men’s cricket team trained under cool winter light at Eden Gardens on New Year’s Eve, putting final touches on their game plan before their ODI series against India opens on January 3, 2027. The fixtures mark Zimbabwe’s first bilateral tour of India in 24 years, drawing strong nostalgic interest from Kolkata fans.

Elsewhere in global sport on December 31, Magnus Carlsen captured a record-extending 10th World Blitz Championship title in Istanbul, defeating Ediz Gurel in the final. Indian-origin British prodigy Bodhana Sivanandan also impressed the chess world, claiming the silver medal in her event and extending a breakout run into 2027.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.kabiniSafari,
    coverCaption: 'International cricket returns to Kolkata in the opening week of January 2027.',
    authorName: 'BuzyIndia Sports Desk',
    authorRole: 'Sports Correspondent',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 3 * HOUR,
    updatedAtMs: JAN_1_2027 - 3 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'pol-delimitation-commission-2027',
    slug: 'justice-satish-chandra-sharma-delimitation-commission-new-year-2027',
    title: 'Justice Satish Chandra Sharma Takes Charge as Delimitation Commission Chair',
    excerpt:
      'Retired Supreme Court judge assumes leadership of the panel tasked with redrawing parliamentary and assembly boundaries under the Delimitation Act.',
    content: `Retired Supreme Court judge Justice Satish Chandra Sharma formally took charge as chairman of the newly constituted Delimitation Commission heading into 2027. The panel’s mandate covers reviewing and redrawing parliamentary and state assembly constituencies under the legal framework of the Delimitation Act.

Constitutional observers expect vigorous engagement across states over representation formulas, demographic weightings, and timelines throughout the year. Separately, President Droupadi Murmu issued a nationwide New Year 2027 address urging unity, resilience, and shared institutional purpose as India enters the new calendar year.`,
    category: 'politics',
    coverImage: NEWS_MEDIA.indiaParliament,
    coverCaption: 'Boundary review and federalism debates are set to shape India’s political calendar.',
    authorName: 'BuzyIndia Politics Desk',
    authorRole: 'Policy & Governance',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 4 * HOUR,
    updatedAtMs: JAN_1_2027 - 4 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'fin-jobs-ai-gcc-real-estate-2027',
    slug: 'india-jobs-ai-impact-gcc-boom-real-estate-84m-sqft-2027',
    title: 'India’s AI Jobs & Real Estate Reset: 2,100+ GCCs Drive Record 84M Sq. Ft. Office Leasing',
    excerpt:
      'While legacy IT fresher hiring cooled, AI/ML demand surged up to 60% and Global Capability Centres lifted prime office rents to ₹97/sq.ft.',
    content: `India’s white-collar economy closed 2026 in the middle of its deepest structural shift in two decades. Traditional permanent IT hiring moderated to roughly 3%–4.3%, while contractual specialist staffing climbed past 10% and AI/ML recruitment surged 29% to 60% across Agentic AI engineering, ML architecture, and data governance.

The undisputed engine behind that hiring pivot is the Global Capability Centre (GCC) ecosystem. India now hosts more than 2,100 GCCs employing over 2 million professionals, with roughly 60% to 64% of new mandates requiring AI, advanced data, cloud, or cybersecurity expertise. Bengaluru holds roughly 28%–30% of net tech additions, Hyderabad leads major-metro acceleration, and Tier-2 hubs such as Coimbatore, Jaipur, Kochi, Ahmedabad, and Vadodara grew 23%–35% year-on-year.

Commercial real estate mirrored the GCC boom. Gross Grade-A office leasing climbed to an all-time peak of 81 to 84 million sq. ft. in 2026, with GCCs accounting for 42%–44% of absorption and average rents rising 6%–12% YoY to roughly ₹97 per sq. ft. per month. Meanwhile, housing entered late-cycle consolidation near 400,000 units sold (+1%–2% YoY) even as average prices rose 5%–9% — led by Bengaluru (+9%) and luxury corridors in Gurugram and Noida.`,
    category: 'financial',
    coverImage: NEWS_MEDIA.techEconomy,
    coverCaption: 'Full city-by-city jobs and property data are available in our India Trends 2026 report.',
    authorName: 'BuzyIndia Economy Desk',
    authorRole: 'Work & Real Estate',
    authorId: 'seed',
    readTimeMinutes: 4,
    status: 'published',
    isTrending: true,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 5 * HOUR,
    updatedAtMs: JAN_1_2027 - 5 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'cur-gurez-avalanche-uidai-update-2027',
    slug: 'kashmir-gurez-avalanche-rescue-uidai-free-aadhaar-update-2027',
    title: 'Gurez Avalanche Rescue Continues in J&K; UIDAI Keeps Online Aadhaar Updates Free',
    excerpt:
      'Emergency teams battle steep snow conditions in Kashmir while citizens receive extended access to free online document updates on mAadhaar.',
    content: `Rescue and relief agencies continued emergency operations in Jammu and Kashmir’s Gurez sector following a severe avalanche that struck a remote mountain village, prompting high-altitude weather advisories across northern districts. Local administration teams prioritized road clearance, medical evacuation, and winter shelter support.

In civic services news, the Unique Identification Authority of India (UIDAI) confirmed that online Aadhaar document and detail updates remain free of cost via the official mAadhaar and myAadhaar portals, encouraging residents to keep identity proofs current without visiting service centres.`,
    category: 'current',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Northern high-altitude districts remain on winter weather alert into early January.',
    authorName: 'BuzyIndia National Desk',
    authorRole: 'Civic & Disasters',
    authorId: 'seed',
    readTimeMinutes: 2,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: JAN_1_2027 - 6 * HOUR,
    updatedAtMs: JAN_1_2027 - 6 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'spt-vaibhav-google-search-sweep-2027',
    slug: 'vaibhav-sooryavanshi-tops-google-india-search-cricketers-sweep-2027',
    title: 'Cricketers Sweep All 10 Most-Searched People Spots in India as Vaibhav Sooryavanshi Leads Again',
    excerpt:
      'The 15-year-old prodigy held #1 for a second straight year ahead of Manav Suthar and Raghu Sharma in Google’s 2026 Year in Search.',
    content: `In a striking snapshot of Indian public curiosity, cricketers occupied every single spot inside the top 10 most-searched personalities in India for 2026. Fifteen-year-old batting sensation Vaibhav Sooryavanshi claimed the #1 ranking for the second consecutive year following an Under-19 World Cup title, an IPL Orange Cap campaign with Rajasthan Royals, and his senior debut.

He was also the lone Indian to break into Google’s global top 10 most-searched athletes. Domestic and franchise standouts Manav Suthar (#2) and Raghu Sharma (#3) followed closely behind, alongside Kartik Sharma, Praful Hinge, and Australian all-rounder Cooper Connolly.

Across overall trending queries, daily finances topped culture: ‘Gold Rate Today’ claimed #1 nationwide ahead of the IPL, WPL, FIFA World Cup, NPCI, ‘Silver Rate Today’, Google Gemini, and Claude.`,
    category: 'sports',
    coverImage: NEWS_MEDIA.sportsStadium,
    coverCaption: 'Breakout young cricketers dominated India’s digital attention throughout 2026.',
    authorName: 'BuzyIndia Sports Desk',
    authorRole: 'Cricket & Trends',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: JAN_1_2027 - 7 * HOUR,
    updatedAtMs: JAN_1_2027 - 7 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'ent-dune3-air-india-ott-2027',
    slug: 'dune-part-three-china-air-india-event-logistics-ott-jan-2027',
    title: 'Air India Launches ‘Event Logistics’ Cargo Arm; ‘Dune: Part Three’ & Fresh OTT Titles Open 2027',
    excerpt:
      'A dedicated live-concert and film cargo service kicks off alongside international cinema releases and India’s most-searched films of 2026.',
    content: `Air India unveiled a dedicated domestic cargo vertical called ‘Event Logistics’ on December 31 to handle complex gear transport for stadium concerts, touring productions, sporting events, and large-scale film shoots across India. Industry promoters welcomed the move as India’s live-entertainment calendar continues expanding beyond Mumbai and Delhi.

Globally, Denis Villeneuve’s ‘Dune: Part Three’ opened in mainland China on December 31, taking third place on day one after clearing final review hurdles. Back home, streaming platforms ushered in January 1 with new releases led by ‘The Twin’ and ‘Mayan: Chapter 1’.

Google’s annual film search rankings meanwhile underscored massive anticipation around sequels and mythological spectacles — led by ‘Dhurandhar: The Revenge’, ‘Ramayana: Part 1’, ‘Jailer 2’, ‘Toxic’, and ‘Hanuman Ansh’.`,
    category: 'entertainment',
    coverImage: NEWS_MEDIA.entertainmentCinema,
    coverCaption: 'Live tours, theatrical sequels, and OTT premieres kick off India’s 2027 cultural slate.',
    authorName: 'BuzyIndia Culture Desk',
    authorRole: 'Cinema & Streaming',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 8 * HOUR,
    updatedAtMs: JAN_1_2027 - 8 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'fod-swiggy-zomato-orders-2027',
    slug: 'swiggy-zomato-annual-food-orders-biryani-coffee-gulab-jamun-2027',
    title: 'Swiggy & Zomato Wrap: Biryani Hits 230M+ Combined Orders as Coffee Edges Tea',
    excerpt:
      'Annual delivery data shows Hyderabad still rules chicken biryani, Gulab Jamun leads sweets, and Dubai-style chocolate and matcha boomed.',
    content: `India’s online food appetite stayed unmistakable in the latest annual wraps from Zomato and Swiggy. Biryani remained the undisputed champion across both apps — recording roughly 12.6 crore (126 million) orders on Zomato and 106.8 million orders on Swiggy (nearly 3.9 plates every second). On Swiggy, six chicken biryanis were ordered for every vegetarian serving, and Hyderabad easily held its crown as India’s biryani capital.

Staples and late-night indulgences filled out the rest of the cart. Burgers, pizzas, dosa, and idli drove everyday volumes, while Bengaluru and Chennai led crisp South Indian breakfast and dinner orders. Between 3 PM and 7 PM, samosas, vada pav, and beverage pairings surged.

Perhaps the biggest cultural twist came from Zomato’s beverage ledger, where coffee orders narrowly edged past traditional tea. Gulab Jamun led classic desserts, while viral trends — led by Dubai-style chocolates, matcha tiramisu, boba tea, and Korean bowls — multiplied across metros after 11 PM.`,
    category: 'food',
    coverImage: NEWS_MEDIA.foodCulinary,
    coverCaption: 'Regional classics and viral global desserts shared India’s delivery spotlight.',
    authorName: 'BuzyIndia Food Desk',
    authorRole: 'Dining & Culture',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: JAN_1_2027 - 9 * HOUR,
    updatedAtMs: JAN_1_2027 - 9 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'lif-germany-sick-leave-debate-2027',
    slug: 'viral-work-culture-debate-india-corporate-sick-leave-2027',
    title: 'Viral Sick-Leave Story Sparks Renewed Debate on Indian Office Culture Entering 2027',
    excerpt:
      'An Indian professional working in Germany described being sent home with a fever for paid rest, reigniting conversations on burnout and boundaries.',
    content: `A viral social media account closed 2026 by putting corporate work norms back in the spotlight across India. An Indian professional living in Germany wrote about showing up to her office with a high fever — only for her manager to immediately send her home with paid sick leave and zero guilt.

The post drew tens of thousands of reactions from Indian professionals comparing presenteeism, late-night chat expectations, and leave stigma at home against European workplace protections. HR leaders responding to the thread noted that younger Indian hires and Global Capability Centres are increasingly weighing psychological safety and clear recovery policies alongside base pay.

As major Indian cities stepped into 2027 with New Year light shows and record public turnouts, balancing ambition with sustainable rest emerged as one of the sharpest lifestyle conversations of the season.`,
    category: 'lifestyle',
    coverImage: NEWS_MEDIA.lifestyleLiving,
    coverCaption: 'Workplace boundaries and sustainable rest are shaping urban lifestyle debates.',
    authorName: 'BuzyIndia Lifestyle Desk',
    authorRole: 'Modern Living',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 10 * HOUR,
    updatedAtMs: JAN_1_2027 - 10 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'hlt-preventive-rest-checklist-2027',
    slug: 'preventive-health-reset-recovery-digital-stress-2027',
    title: 'The 2027 Preventive Health Reset: Why Sleep, Recovery & Basic Screenings Beat Hype',
    excerpt:
      'Clinicians advise anchoring New Year health goals on consistent sleep, fever recovery, and annual blood panels rather than short-lived trends.',
    content: `Heading into 2027, preventive physicians across Indian metros are urging patients to trade extreme January resets for four durable habits: consistent sleep windows, respectful recovery during viral fevers, daily walking after meals, and baseline annual screenings covering HbA1c, lipid profile, blood pressure, vitamin D, and thyroid markers.

Digital friction also plays an underestimated role in everyday stress — highlighted this week when an internal ICICI Bank app glitch briefly locked customers out before service was restored, reminding households to keep calm backup buffers and step away from constant screen refreshing.

Doctors emphasize that sustainable health gains rarely depend on costly supplements; steady movement, modest evening meals, and taking genuine rest days deliver far stronger returns across a full year.`,
    category: 'health',
    coverImage: NEWS_MEDIA.healthWellness,
    coverCaption: 'Simple annual checkups and recovery habits outperform short-lived New Year plans.',
    authorName: 'BuzyIndia Health Desk',
    authorRole: 'Preventive Wellness',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 11 * HOUR,
    updatedAtMs: JAN_1_2027 - 11 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'trv-taj-mahal-konark-heritage-2027',
    slug: 'india-most-visited-monuments-taj-mahal-konark-qutub-2027',
    title: 'Taj Mahal Leads India’s Heritage Tourism With 5.35M Domestic Visits; Konark & Delhi Sites Surge',
    excerpt:
      'Official ASI figures confirm Agra’s icon still tops both domestic and foreign visitors, followed by Konark Sun Temple, Qutub Minar, and Red Fort.',
    content: `India’s centrally protected heritage landmarks continue drawing massive crowds across both domestic and international circuits. Official tourism and Archaeological Survey of India (ASI) figures confirm the Taj Mahal in Agra remains #1 by a wide margin, recording roughly 5.35 million (53.5 lakh) domestic visitors and more than 548,000 foreign visits.

Konark’s Sun Temple in Odisha stood out as the #2 domestic draw with over 3.4 million visits, highlighting growing east-coast heritage demand. New Delhi’s Qutub Minar (#3) and Red Fort (#4), Maharashtra’s Ellora Caves (#5), Agra Fort (#6 — #2 nationally for foreign tourists at 227,000+), and Hyderabad’s Golconda Fort (#7) rounded out the core rankings.

At the state level, Uttar Pradesh continued dominating domestic tourism — lifted by both heritage magnets and massive spiritual travel including the Prayagraj Maha Kumbh — while Maharashtra, West Bengal, Delhi, and Rajasthan anchored foreign itineraries.`,
    category: 'travel',
    coverImage: NEWS_MEDIA.travelScenic,
    coverCaption: 'Domestic travelers are expanding beyond classic stops toward Konark, Ellora, and Golconda.',
    authorName: 'BuzyIndia Travel Desk',
    authorRole: 'Heritage & Destinations',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '31 Dec 2026',
    createdAtMs: JAN_1_2027 - 12 * HOUR,
    updatedAtMs: JAN_1_2027 - 12 * HOUR,
    isSeedPreview: true,
  },
  {
    id: 'blg-india-entering-2027-ledger',
    slug: 'closing-2026-gold-ai-jobs-biryani-and-cities-2027',
    title: 'What India’s 2026 Data Really Tells Us Entering 2027',
    excerpt:
      'When gold rates beat Bollywood in search, GCCs outpaced IT giants, and Tier-2 hubs boomed, everyday India quietly wrote a new playbook.',
    content: `Strip away the noise of 2026 and the hard numbers tell a remarkably grounded story about where India is heading in 2027. Households checked ‘Gold Rate Today’ more than any movie trailer or political headline. Equity investors rewarded cash-generating exchanges, hospitals, and pharma while repricing legacy tech. Young savers watched silver whip up and back down in a single cycle.

Inside offices, AI stopped being a slide-deck buzzword and began reshaping career ladders — creating intense demand for specialists inside 2,100+ Global Capability Centres while tightening the path for generic coding roles. Real estate quietly followed those paychecks, lifting Grade-A office leasing to a record 81–84 million sq. ft. and nudging fast-growing hubs like Hyderabad and Tier-2 cities squarely into the national conversation.

Yet some rituals barely budged: India still watched cricket obsessively, visited the Taj Mahal by the millions, ordered biryani more than 230 million times across Zomato and Swiggy, and debated how to build healthier workplaces. That mix of ambition, pragmatism, and familiarity is the real starting line for 2027.`,
    category: 'blog',
    coverImage: NEWS_MEDIA.editorialBlog,
    coverCaption: 'Explore our dedicated India Trends 2026 page for every table and ranking.',
    authorName: 'BuzyIndia Editorial Desk',
    authorRole: 'Essay & Commentary',
    authorId: 'seed',
    readTimeMinutes: 3,
    status: 'published',
    isTrending: false,
    isFeatured: false,
    publishedDateLabel: '01 Jan 2027',
    createdAtMs: JAN_1_2027 - 13 * HOUR,
    updatedAtMs: JAN_1_2027 - 13 * HOUR,
    isSeedPreview: true,
  },
];

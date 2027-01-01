export interface RankedItem {
  rank: number;
  title: string;
  subtitle: string;
  metric?: string;
}

export interface EcommercePlatform {
  id: string;
  name: string;
  focus: string;
  categories: {
    name: string;
    topItems: string;
  }[];
}

export interface FoodMetric {
  label: string;
  value: string;
  detail: string;
}

export interface MonumentRow {
  rank: number;
  name: string;
  cityState: string;
  domesticNote: string;
  foreignNote: string;
  barPct: number;
}

export interface JobCityData {
  id: string;
  city: string;
  headline: string;
  focus: string;
  highlights: string[];
}

export interface RealEstateCityRow {
  city: string;
  officeLeasing: string;
  officeShareOrTrend: string;
  residentialTrend: string;
  keyDriver: string;
}

export const TOP_SEARCHES_OVERALL: RankedItem[] = [
  { rank: 1, title: 'Gold Rate Today', subtitle: 'Daily bullion tracking drove record search spikes nationwide' },
  { rank: 2, title: 'Indian Premier League (IPL)', subtitle: 'Scores, standings, and Royal Challengers Bengaluru’s title run' },
  { rank: 3, title: 'Women’s Premier League (WPL)', subtitle: 'Fast-growing domestic cricket tournament interest' },
  { rank: 4, title: 'FIFA World Cup', subtitle: 'High late-night search volume during North America tournament' },
  { rank: 5, title: 'NPCI', subtitle: 'UPI rules and merchant discount discussions gripped users' },
  { rank: 6, title: 'Silver Rate Today', subtitle: 'Volatile price swings mirrored record precious-metal attention' },
  { rank: 7, title: 'T20 World Cup', subtitle: 'Match schedules, squads, and live score updates' },
  { rank: 8, title: '67', subtitle: 'Viral internet culture and meme query across social platforms' },
  { rank: 9, title: 'Google Gemini', subtitle: 'Surge in everyday AI research, writing, and utility adoption' },
  { rank: 10, title: 'Claude', subtitle: 'Rapid rise in assistant searches alongside coding and office workflows' },
];

export const MOST_SEARCHED_PEOPLE: RankedItem[] = [
  {
    rank: 1,
    title: 'Vaibhav Sooryavanshi',
    subtitle: '15-year-old batting prodigy · #1 for second consecutive year (U-19 WC title, IPL Orange Cap, senior debut)',
  },
  {
    rank: 2,
    title: 'Manav Suthar',
    subtitle: 'Domestic & IPL breakout spinner · Strong red-ball and franchise interest',
  },
  {
    rank: 3,
    title: 'Raghu Sharma',
    subtitle: 'Domestic cricket standout capturing nationwide search spikes',
  },
  {
    rank: 4,
    title: 'Kartik Sharma',
    subtitle: 'Part of the historic sweep where cricketers held all 10 top slots in India',
  },
  {
    rank: 5,
    title: 'Praful Hinge',
    subtitle: 'High-interest emerging domestic performer throughout the 2026 season',
  },
  {
    rank: 6,
    title: 'Cooper Connolly',
    subtitle: 'Notable international cricketer featured inside India’s top-10 people list',
  },
];

export const MOST_SEARCHED_FILMS: RankedItem[] = [
  { rank: 1, title: 'Dhurandhar: The Revenge', subtitle: 'Spy-action blockbuster led by Ranveer Singh · Dir. Aditya Dhar' },
  { rank: 2, title: 'Ramayana: Part 1', subtitle: 'Mythological epic starring Ranbir Kapoor and Yash · Dir. Nitesh Tiwari' },
  { rank: 3, title: 'Jailer 2', subtitle: 'Rajinikanth’s high-anticipation return as Tiger Muthuvel Pandian' },
  { rank: 4, title: 'Toxic: A Fairy Tale for Grown-Ups', subtitle: 'Pan-India action drama led by Yash' },
  { rank: 5, title: 'Hanuman Ansh', subtitle: 'Mythological cinema holding strong audience curiosity' },
  { rank: 6, title: 'Obsession', subtitle: 'Breakout thriller rounding out the year’s top search slate' },
  { rank: 7, title: 'Border 2', subtitle: 'Patriotic war sequel drawing sustained trailer and cast searches' },
  { rank: 8, title: 'Drishyam: The Conclusion', subtitle: 'Finale buzz for one of India’s biggest suspense franchises' },
  { rank: 9, title: 'Mirzapur: The Movie', subtitle: 'Streaming phenomenon making the leap to theatrical release' },
  { rank: 10, title: 'The Odyssey', subtitle: 'Major global theatrical event drawing strong Indian search traffic' },
];

export const ECOMMERCE_PLATFORMS: EcommercePlatform[] = [
  {
    id: 'amazon',
    name: 'Amazon India',
    focus: 'Branded electronics, premium appliances, skincare, and Tier-2/3 upgrades.',
    categories: [
      { name: 'Electronics & Gadgets', topItems: 'Smartphones, wireless earbuds, smartwatches, Bluetooth speakers, power banks' },
      { name: 'Home & Kitchen', topItems: 'Air fryers, mixer-grinders, water purifiers, robotic vacuum cleaners' },
      { name: 'Beauty & Personal Care', topItems: 'Skincare serums, sunscreens, face washes, styling tools' },
      { name: 'Fashion & Footwear', topItems: 'Branded cotton tees, denim, and daily running sneakers' },
    ],
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    focus: 'Mass-market festive demand, large appliances, and value smartphones.',
    categories: [
      { name: 'Large Appliances & TVs', topItems: 'Refrigerators, fully automatic washing machines, smart TVs' },
      { name: 'Mobile Phones', topItems: 'Budget and mid-range smartphones (Realme, Poco, Samsung, Xiaomi)' },
      { name: 'Ethnic & Daily Apparel', topItems: 'Affordable kurta sets, festive wear, everyday casuals' },
      { name: 'Footwear & Accessories', topItems: 'Casual sneakers, sandals, slippers, everyday watches' },
    ],
  },
  {
    id: 'meesho',
    name: 'Meesho',
    focus: 'Ultra-value unbranded goods powered by Tier-3 and Tier-4 households.',
    categories: [
      { name: 'Women’s Ethnic Wear', topItems: 'Sarees, unstitched dress materials, budget daily kurtis' },
      { name: 'Imitation Jewellery', topItems: 'Festive sets, daily-wear earrings, mangalsutras' },
      { name: 'Home Organization', topItems: 'Storage containers, bedsheets, cushion covers, utility racks' },
      { name: 'Budget Beauty', topItems: 'Affordable makeup kits, hair accessories, grooming tools' },
    ],
  },
  {
    id: 'blinkit',
    name: 'Blinkit (Quick Commerce)',
    focus: 'Instant daily replenishment, snacks, emergency needs, and last-minute gifts.',
    categories: [
      { name: 'Groceries & Fresh', topItems: 'Milk, curd, bread, eggs, seasonal fruits, vegetables' },
      { name: 'Munchies & Beverages', topItems: 'Chips, cold drinks, ice creams, instant noodles, chocolates' },
      { name: 'Emergency Essentials', topItems: 'Baby diapers, wet wipes, sanitary pads, OTC medicines' },
      { name: 'Urgent Tech & Gifting', topItems: 'Charging cables, batteries, power banks, flowers, pooja items' },
    ],
  },
];

export const FOOD_DELIVERY_METRICS: FoodMetric[] = [
  {
    label: 'Zomato Annual Biryani',
    value: '~12.6 Crore',
    detail: '126 million plates ordered — #1 item nationally by a wide margin.',
  },
  {
    label: 'Swiggy Annual Biryani',
    value: '106.8 Million',
    detail: 'Averaging ~3.9 plates every second; 6 chicken biryanis per 1 veg.',
  },
  {
    label: 'Biryani Capital',
    value: 'Hyderabad',
    detail: 'Retained the crown for chicken biryani volume ahead of Bengaluru.',
  },
  {
    label: 'Top Traditional Dessert',
    value: 'Gulab Jamun',
    detail: 'Led sweet orders across major hubs alongside chocolate lava cakes.',
  },
];

export const FOOD_TRENDS_COMPARISON = [
  {
    category: 'Core Staples',
    detail: 'Chicken & veg burgers, pizzas, and crispy South Indian staples (Dosa & Idli led by Bengaluru and Chennai).',
  },
  {
    category: 'Evening Snacks (3–7 PM)',
    detail: 'Samosas, Vada Pav, and chai/coffee combos dominated mid-day spikes.',
  },
  {
    category: 'Beverage Shift',
    detail: 'Zomato recorded coffee orders narrowly edging past traditional tea across urban catchments.',
  },
  {
    category: 'Viral & Global Crazes',
    detail: 'Dubai-style chocolates, matcha drinks & tiramisu, boba tea, and Korean/Mexican fast-casual bowls saw multi-fold growth.',
  },
  {
    category: 'Late-Night Ordering',
    detail: 'Post-11 PM carts (pizzas, desserts, munchies) expanded faster than standard dinner windows.',
  },
  {
    category: 'Platform Edge',
    detail: 'Zomato led slightly in monthly order frequency; Swiggy sustained strong average order value (AOV) per basket.',
  },
];

export const TOP_MONUMENTS: MonumentRow[] = [
  {
    rank: 1,
    name: 'Taj Mahal',
    cityState: 'Agra, Uttar Pradesh',
    domesticNote: '~5.35 million (53.5 lakh)',
    foreignNote: '548,000+ (5.4 lakh+)',
    barPct: 100,
  },
  {
    rank: 2,
    name: 'Sun Temple',
    cityState: 'Konark, Odisha',
    domesticNote: '3.4 million+ domestic visits',
    foreignNote: 'Major east-coast heritage draw',
    barPct: 64,
  },
  {
    rank: 3,
    name: 'Qutub Minar',
    cityState: 'New Delhi',
    domesticNote: 'Top 3 centrally protected site',
    foreignNote: 'Top 3 for foreign visitors',
    barPct: 54,
  },
  {
    rank: 4,
    name: 'Red Fort',
    cityState: 'Old Delhi',
    domesticNote: 'Top 4 domestic monument',
    foreignNote: 'High capital-circuit footfall',
    barPct: 48,
  },
  {
    rank: 5,
    name: 'Ellora Caves',
    cityState: 'Chhatrapati Sambhajinagar, Maharashtra',
    domesticNote: 'Top 5 domestic monument',
    foreignNote: 'Strong UNESCO circuit demand',
    barPct: 42,
  },
  {
    rank: 6,
    name: 'Agra Fort',
    cityState: 'Agra, Uttar Pradesh',
    domesticNote: 'Top 6 domestic monument',
    foreignNote: '227,000+ (#2 foreign nationally)',
    barPct: 38,
  },
  {
    rank: 7,
    name: 'Golconda Fort',
    cityState: 'Hyderabad, Telangana',
    domesticNote: 'Top 7 domestic monument',
    foreignNote: 'Growing south heritage corridor',
    barPct: 34,
  },
];

export const TOP_TOURISM_STATES = [
  {
    label: 'Domestic Tourism Leader',
    value: 'Uttar Pradesh',
    note: 'Anchored by Agra heritage sites and massive spiritual tourism including the Prayagraj Maha Kumbh.',
  },
  {
    label: 'Top Foreign Visitor States',
    value: 'UP, Maharashtra, WB, Delhi & Rajasthan',
    note: 'Gateway metros Delhi and Mumbai alongside Agra and heritage Rajasthan anchor international itineraries.',
  },
  {
    label: 'Notable Momentum Sites',
    value: 'Chittorgarh Fort & Humayun’s Tomb',
    note: 'Posted sharp percentage footfall jumps as domestic travelers broadened beyond classic single-stop trips.',
  },
];

export const JOB_MARKET_HEADLINES = [
  { label: 'AI / ML Hiring Surge', value: '+29% to +60%', note: 'Fastest-expanding roles: Agentic AI Engineers, AI PMs, Data/ML Architects.' },
  { label: 'GCC Footprint in India', value: '2,100+ Centres', note: 'Employing 2M+ professionals; 60–64% of new GCC roles seek AI, data, or cloud skills.' },
  { label: 'Permanent IT Hiring', value: '+3% to +4.3%', note: 'Muted legacy IT volume hiring contrasted with >10% growth in contract/project staffing.' },
  { label: 'Tier-2 GCC Expansion', value: '+23% to +35% YoY', note: 'Outpaced legacy metros in headcount growth across emerging cities.' },
];

export const JOB_CITY_DATA: JobCityData[] = [
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    headline: 'Captures ~28%–30% of net tech additions and GCC hiring.',
    focus: 'AI Labs, Product R&D & Deep-Tech GCCs',
    highlights: [
      'Remains India’s undisputed software and AI engineering capital.',
      'High wage inflation and attrition pushed firms to diversify secondary teams outward.',
      'Strongest concentration of senior (8–16 yrs) architecture and Agentic AI mandates.',
    ],
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    headline: 'Fastest-growing major metro for advanced tech & new GCC launches.',
    focus: 'Cloud Engineering, Life Sciences & AI/ML Centers',
    highlights: [
      'Captured heavy talent migration from traditional IT services into global product centers.',
      'Rapidly expanded large-scale campus footprints across HITEC City and Financial District.',
      'Also led major metros in annual Grade-A office rental appreciation.',
    ],
  },
  {
    id: 'pune-mumbai',
    city: 'Mumbai & Pune',
    headline: 'Anchors BFSI Global Capability Centres and consulting engineering.',
    focus: 'Fintech, Banking GCCs, Digital Product & Advisory',
    highlights: [
      'Pune emerged with a double-digit share of nationwide GCC expansions.',
      'Mumbai drew strong BFSI, capital markets, and domestic enterprise leadership hiring.',
      'Mid-career generalist roles faced compression while compliance, cyber, and AI roles grew.',
    ],
  },
  {
    id: 'ncr',
    city: 'Delhi-NCR',
    headline: 'Resilient hiring led by Gurugram & Noida consumer and auto R&D hubs.',
    focus: 'Retail Tech, Consumer Internet, Automotive R&D & BFSI',
    highlights: [
      'Maintained strong corporate headquarters and GCC hiring across Golf Course Extension & CyberCity.',
      'Increased contract and specialist hiring for AI rollout and data governance teams.',
      'Tight prime office vacancy underscored robust corporate occupancy.',
    ],
  },
  {
    id: 'tier2',
    city: 'Tier-2 Hubs',
    headline: 'Coimbatore, Jaipur, Kochi, Ahmedabad & Vadodara grew 23%–35% YoY.',
    focus: 'Cost-Efficient Delivery, Engineering Support & Regional Hubs',
    highlights: [
      'Benefited from lower attrition, modern plug-and-play offices, and improving airports/rail.',
      'Attracted mid-size GCCs expanding outside congested metro hubs.',
      'Created fresh opportunities for local graduates squeezed by muted legacy metro fresher drives.',
    ],
  },
];

export const REAL_ESTATE_NATIONAL_STATS = [
  { label: 'Grade-A Office Leasing (2026)', value: '81–84M sq. ft.', note: 'Record high across top cities (+3.7% to +8% YoY).' },
  { label: 'GCC Share of Office Leasing', value: '42% – 44%', note: 'Primary anchor alongside historic flex/co-working demand.' },
  { label: 'Avg. Grade-A Office Rent', value: '₹97 / sq. ft./mo', note: 'Up 6%–12% YoY on flight-to-quality corporate assets.' },
  { label: 'Housing Sales & Prices', value: '~400K Units', note: 'Volumes steady (+1%–2% YoY); prices up 5%–9% annually.' },
];

export const REAL_ESTATE_CITIES: RealEstateCityRow[] = [
  {
    city: 'Bengaluru',
    officeLeasing: '22.6 – 23.9M sq. ft.',
    officeShareOrTrend: '28%–30% national share (#1)',
    residentialTrend: '+9% YoY avg. price growth',
    keyDriver: 'Large GCC campuses & tech-corridor residential launches.',
  },
  {
    city: 'Delhi-NCR',
    officeLeasing: '11.6 – 15.4M sq. ft.',
    officeShareOrTrend: 'Prime vacancies at 15-yr lows',
    residentialTrend: 'Double-digit luxury corridor jumps',
    keyDriver: 'Gurugram CyberCity/GCR Extension & select Noida hubs.',
  },
  {
    city: 'Hyderabad',
    officeLeasing: '12.9 – 15.4M sq. ft.',
    officeShareOrTrend: 'Up to +12% YoY rent growth (fastest)',
    residentialTrend: '+7% YoY steady appreciation',
    keyDriver: 'Double-digit GCC leasing surge & suburban infra rollouts.',
  },
  {
    city: 'Mumbai (MMR)',
    officeLeasing: '10.0 – 12.4M sq. ft.',
    officeShareOrTrend: 'Multi-year low prime vacancies',
    residentialTrend: 'Highest ticket sizes nationwide',
    keyDriver: 'BFSI demand, domestic corporates & luxury redevelopment.',
  },
];

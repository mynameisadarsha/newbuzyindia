export interface MarketIndexRow {
  name: string;
  symbol: string;
  closeLabel: string;
  return2026Pct: number;
  note: string;
}

export interface StockReturnRow {
  rank: number;
  name: string;
  sector: string;
  return2026Pct: number;
  returnLabel: string;
  driver: string;
}

export interface SectorReturnRow {
  sector: string;
  return2026Pct: number;
  returnLabel: string;
  trend: 'Outperformer' | 'Resilient' | 'Underperformer';
  summary: string;
}

export interface MetalReturnCard {
  name: string;
  unit: string;
  mcxCloseLabel: string;
  return2025Label: string;
  pullback2026Label: string;
  fromPeakLabel: string;
  driverSummary: string;
}

export const MARKETS_AS_OF = 'Year-End Close · 31 Dec 2026 (Reported Figures)';

export const BENCHMARK_INDICES: MarketIndexRow[] = [
  {
    name: 'BSE Sensex',
    symbol: 'SENSEX',
    closeLabel: '82,253.23',
    return2026Pct: -3.6,
    note: 'Snapped a multi-year winning streak amid FII outflows and global rate repricing.',
  },
  {
    name: 'Nifty 50',
    symbol: 'NIFTY',
    closeLabel: '25,259.50',
    return2026Pct: -3.33,
    note: 'Defended by pharma and select banking names while IT and FMCG dragged.',
  },
];

export const TOP_NIFTY_GAINERS: StockReturnRow[] = [
  {
    rank: 1,
    name: 'BSE Ltd.',
    sector: 'Exchanges & Capital Markets',
    return2026Pct: 54.2,
    returnLabel: '+50.7% to +57.7%',
    driver: 'Strong exchange transaction activity and surging derivatives participation.',
  },
  {
    rank: 2,
    name: 'Eternal Ltd.',
    sector: 'Consumer Tech',
    return2026Pct: 48.7,
    returnLabel: '+48.7% to +48.8%',
    driver: 'Quick-commerce expansion and steady profitability momentum across food delivery.',
  },
  {
    rank: 3,
    name: 'Apollo Hospitals',
    sector: 'Healthcare',
    return2026Pct: 34.5,
    returnLabel: '+33.1% to +36.0%',
    driver: 'Rising occupancy, specialty care mix, and resilient domestic healthcare demand.',
  },
  {
    rank: 4,
    name: 'Sun Pharmaceutical',
    sector: 'Pharma',
    return2026Pct: 26.3,
    returnLabel: '+24.3% to +28.3%',
    driver: 'Anchored the broader pharma sector rally on specialty drug sales and defensive flows.',
  },
  {
    rank: 5,
    name: 'Adani Ports & SEZ',
    sector: 'Infrastructure & Logistics',
    return2026Pct: 26.0,
    returnLabel: '~+26.0%',
    driver: 'Steady cargo volume expansion across east and west coast port terminals.',
  },
  {
    rank: 6,
    name: 'ICICI Bank',
    sector: 'Private Banking',
    return2026Pct: 21.0,
    returnLabel: '~+21.0%',
    driver: 'Consistent loan growth, clean asset quality, and strong deposit franchise.',
  },
];

export const TOP_NIFTY_LOSERS: StockReturnRow[] = [
  {
    rank: 1,
    name: 'Tata Motors Passenger Vehicles',
    sector: 'Automobiles',
    return2026Pct: -33.4,
    returnLabel: '~-33.4%',
    driver: 'Weakest Nifty mover amid domestic PV demand normalization and margin pressure.',
  },
  {
    rank: 2,
    name: 'Jio Financial Services',
    sector: 'Financial Services',
    return2026Pct: -33.1,
    returnLabel: '~-33.1%',
    driver: 'Heavy valuation reset after prior listing-era optimism and slow rollout cadence.',
  },
  {
    rank: 3,
    name: 'Infosys',
    sector: 'IT Services',
    return2026Pct: -32.7,
    returnLabel: '-32.6% to -32.8%',
    driver: 'Cautious overseas client budgets and market reassessment around AI-led billing.',
  },
  {
    rank: 4,
    name: 'ITC',
    sector: 'FMCG & Conglomerate',
    return2026Pct: -26.6,
    returnLabel: '~-26.6%',
    driver: 'Input-cost inflation and softer rural-urban discretionary consumption.',
  },
  {
    rank: 5,
    name: 'Maruti Suzuki India',
    sector: 'Automobiles',
    return2026Pct: -22.9,
    returnLabel: '-22.5% to -23.3%',
    driver: 'Profit booking following high inventory levels and competitive EV/SUV pricing.',
  },
  {
    rank: 6,
    name: 'HDFC Life Insurance',
    sector: 'Insurance',
    return2026Pct: -22.6,
    returnLabel: '~-22.6%',
    driver: 'Regulatory product-margin adjustments and muted retail policy momentum.',
  },
  {
    rank: 7,
    name: 'Reliance Industries',
    sector: 'Conglomerate & Energy',
    return2026Pct: -22.0,
    returnLabel: '~-22.0%',
    driver: 'Crude volatility, refining spread swings, and persistent FII index selling.',
  },
  {
    rank: 8,
    name: 'Tata Consultancy Services',
    sector: 'IT Services',
    return2026Pct: -21.8,
    returnLabel: '~-21.8%',
    driver: 'Delayed enterprise IT deals in North America and sector-wide AI transition drag.',
  },
];

export const SECTOR_RETURNS_2026: SectorReturnRow[] = [
  {
    sector: 'Nifty Pharma',
    return2026Pct: 38.0,
    returnLabel: '+37% to +39%',
    trend: 'Outperformer',
    summary: 'Strongest sectoral index of 2026, favored as a defensive shelter amid macro swings.',
  },
  {
    sector: 'PSU & Private Banks',
    return2026Pct: 6.0,
    returnLabel: '+5% to +7%',
    trend: 'Resilient',
    summary: 'Supported by healthy credit demand and stable balance sheets despite FII outflows.',
  },
  {
    sector: 'Nifty Realty',
    return2026Pct: 5.5,
    returnLabel: '+5% to +7%',
    trend: 'Resilient',
    summary: 'Backed by record Grade-A office leasing and steady luxury housing pricing.',
  },
  {
    sector: 'Nifty FMCG',
    return2026Pct: -13.99,
    returnLabel: '-13.99%',
    trend: 'Underperformer',
    summary: 'Hit by elevated raw material prices and slower volume growth across staples.',
  },
  {
    sector: 'Nifty IT',
    return2026Pct: -15.87,
    returnLabel: '-15.87%',
    trend: 'Underperformer',
    summary: 'Worst-performing major sector on weak global tech spend and AI disruption fears.',
  },
];

export const PRECIOUS_METALS_DATA: MetalReturnCard[] = [
  {
    name: 'Gold (MCX)',
    unit: 'per 10 grams',
    mcxCloseLabel: '₹1.23L – ₹1.25L',
    return2025Label: '+47% to +75% (2025 bull run from ~₹78,500 to >₹1.36L)',
    pullback2026Label: '-16% to -20% (global YTD pullback)',
    fromPeakLabel: '~-30% below Jan 2026 peak levels',
    driverSummary:
      'After an extraordinary 2025 rally powered by central bank buying and safe-haven flows, gold cooled in 2026 as the US dollar strengthened and global interest-rate expectations turned tighter. Multi-year holders remain comfortably in profit.',
  },
  {
    name: 'Silver (MCX)',
    unit: 'per kg',
    mcxCloseLabel: '₹1.47L – ₹1.50L',
    return2025Label: '+100%+ rally (scaled toward ₹1.8L–₹2.0L+ by end-2025)',
    pullback2026Label: '-40%+ (global YTD correction)',
    fromPeakLabel: '~-60% off early-2026 spike before late-Dec recovery',
    driverSummary:
      'Silver swung far harder than gold—surging on EV, solar, and electronics demand through 2025 before enduring a sharp speculative flush in 2026. Domestic prices stabilized near ₹1.47–₹1.50 lakh/kg into year-end.',
  },
];

export interface GstMonthRow {
  month: string;
  shortLabel: string;
  fiscalYear: 'FY 2025–26' | 'FY 2026–27';
  grossCrore: number;
  yoyPct: number;
  note?: string;
}

export const GST_DECEMBER_2026 = {
  releaseDate: 'Provisional · Released 01 Jan 2027 (Ministry of Finance)',
  monthLabel: 'December 2026',
  grossTotal: '₹2,16,363 Cr',
  grossYoY: '+24.0% YoY',
  grossPrevYear: '₹1,74,550 Cr (Dec 2025)',
  domesticGross: '₹1,44,476 Cr',
  domesticYoY: '+17.9% YoY',
  importGross: '₹71,887 Cr',
  importYoY: '+38.3% YoY',
  netTotal: '₹1,74,568 Cr',
  netYoY: '+19.9% YoY',
  netPrevYear: '₹1,45,570 Cr (Dec 2025)',
  totalRefunds: '₹41,795 Cr',
  refundsYoY: '+44.2% YoY',
  domesticRefunds: '₹26,791 Cr (+45.5% YoY)',
  exportRefunds: '₹15,003 Cr (+42.1% YoY)',
  fyCumulativeGross: '₹19,10,478 Cr',
  fyCumulativeYoY: '+15.8% YoY (Apr–Dec 2026)',
  milestoneNote: '6th month in FY 2026–27 above ₹2 lakh crore',
} as const;

export const GST_MONTHLY_2026: GstMonthRow[] = [
  { month: 'January 2026', shortLabel: 'Jan', fiscalYear: 'FY 2025–26', grossCrore: 193384, yoyPct: 6.2 },
  { month: 'February 2026', shortLabel: 'Feb', fiscalYear: 'FY 2025–26', grossCrore: 183609, yoyPct: 8.1 },
  { month: 'March 2026', shortLabel: 'Mar', fiscalYear: 'FY 2025–26', grossCrore: 200064, yoyPct: 8.8, note: 'Crossed ₹2L Cr' },
  { month: 'April 2026', shortLabel: 'Apr', fiscalYear: 'FY 2026–27', grossCrore: 242702, yoyPct: 2.5, note: 'Year high' },
  { month: 'May 2026', shortLabel: 'May', fiscalYear: 'FY 2026–27', grossCrore: 194184, yoyPct: -3.4, note: 'Adjusted baseline' },
  { month: 'June 2026', shortLabel: 'Jun', fiscalYear: 'FY 2026–27', grossCrore: 194812, yoyPct: 5.5 },
  { month: 'July 2026', shortLabel: 'Jul', fiscalYear: 'FY 2026–27', grossCrore: 211205, yoyPct: 7.9, note: 'Crossed ₹2L Cr' },
  { month: 'August 2026', shortLabel: 'Aug', fiscalYear: 'FY 2026–27', grossCrore: 199853, yoyPct: 14.8 },
  { month: 'September 2026', shortLabel: 'Sep', fiscalYear: 'FY 2026–27', grossCrore: 203521, yoyPct: 14.7, note: 'Crossed ₹2L Cr' },
  { month: 'October 2026', shortLabel: 'Oct', fiscalYear: 'FY 2026–27', grossCrore: 231290, yoyPct: 22.9, note: 'Festive peak' },
  { month: 'November 2026', shortLabel: 'Nov', fiscalYear: 'FY 2026–27', grossCrore: 216548, yoyPct: 27.2, note: 'Crossed ₹2L Cr' },
  { month: 'December 2026', shortLabel: 'Dec', fiscalYear: 'FY 2026–27', grossCrore: 216363, yoyPct: 24.0, note: 'Latest release' },
];

export const GST_DEC_2026_COMPONENTS = [
  { label: 'CGST', value: '₹40,290 Cr', sharePct: 18.6 },
  { label: 'SGST', value: '₹48,294 Cr', sharePct: 22.3 },
  { label: 'IGST (incl. imports)', value: '₹1,27,779 Cr', sharePct: 59.1 },
] as const;

export interface GstStateRow {
  state: string;
  dec2026Crore: number;
  yoyPct: number;
  dec2025Crore?: number;
  highlight?: string;
}

export const GST_STATE_WISE_DEC_2026: GstStateRow[] = [
  { state: 'Maharashtra', dec2026Crore: 31427, yoyPct: 8, highlight: 'Largest contributor' },
  { state: 'Karnataka', dec2026Crore: 14507, yoyPct: 21 },
  { state: 'Haryana', dec2026Crore: 12168, yoyPct: 29 },
  { state: 'Gujarat', dec2026Crore: 11978, yoyPct: 21 },
  { state: 'Tamil Nadu', dec2026Crore: 10377, yoyPct: 6 },
  { state: 'Uttar Pradesh', dec2026Crore: 9505, yoyPct: 31, highlight: 'Fastest top-6 state' },
  { state: 'Delhi (UT)', dec2026Crore: 6529, yoyPct: 18, dec2025Crore: 5519 },
  { state: 'Telangana', dec2026Crore: 6006, yoyPct: 33, dec2025Crore: 4523, highlight: '#3 % growth' },
  { state: 'West Bengal', dec2026Crore: 5447, yoyPct: 14, dec2025Crore: 4781 },
  { state: 'Odisha', dec2026Crore: 4483, yoyPct: 21, dec2025Crore: 3708 },
  { state: 'Rajasthan', dec2026Crore: 4252, yoyPct: 12, dec2025Crore: 3808 },
  { state: 'Madhya Pradesh', dec2026Crore: 3877, yoyPct: 40, dec2025Crore: 2775, highlight: '#2 % growth' },
  { state: 'Kerala', dec2026Crore: 3126, yoyPct: 14, dec2025Crore: 2752 },
  { state: 'Punjab', dec2026Crore: 2723, yoyPct: 45, dec2025Crore: 1879, highlight: '#1 % growth' },
];



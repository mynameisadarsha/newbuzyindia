import {
  ShieldCheck,
  FileText,
  Plane,
  Wallet,
  Briefcase,
  Utensils,
  Building2,
  Store,
  Landmark,
  CreditCard,
  Receipt,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react';
import { MEDIA } from '../assets/media';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServicePackage {
  name: string;
  price: string;
  cadence: string;
  includes: string[];
  highlighted?: boolean;
}

export interface DedicatedServicePage {
  slug: string;
  id: string;
  shortTitle: string;
  navLabel: string;
  category: 'Tax & GST' | 'Business Licenses' | 'Citizen & Employee';
  priceBadge: string;
  turnaround: string;
  heroSummary: string;
  localRelevance: string;
  icon: LucideIcon;
  image?: string;
  highlights: string[];
  documentsRequired: string[];
  eligibilityAndRules: string[];
  processSteps: ServiceStep[];
  packages: ServicePackage[];
  faqs: ServiceFaq[];
}

export const DEDICATED_SERVICES: DedicatedServicePage[] = [
  {
    slug: '/gst-registration-bangalore',
    id: 'gst-registration',
    shortTitle: 'GST Registration',
    navLabel: 'GST Registration',
    category: 'Tax & GST',
    priceBadge: '₹1,499/-',
    turnaround: '3–5 Working Days',
    heroSummary:
      'Complete end-to-end GSTIN registration in Bengaluru for proprietorships, partnerships, LLPs, and private limited companies at a flat ₹1,499/- professional fee.',
    localRelevance:
      'Whether you operate from a commercial office in Whitefield, a retail shop in Jayanagar, or a coworking desk in Koramangala or HSR Layout, our Bengaluru tax desk handles Karnataka GST portal filing, HSN/SAC mapping, and Aadhaar authentication.',
    icon: ShieldCheck,
    image: MEDIA.gstCompliance,
    highlights: [
      'Flat ₹1,499/- all-inclusive professional filing fee',
      'TRN & ARN tracking until GSTIN Certificate (REG-06) download',
      'Accurate HSN / SAC code selection for your industry',
      'Guidance on Karnataka commercial & coworking NOC documentation',
    ],
    documentsRequired: [
      'PAN Card & Aadhaar Card of Proprietor / Partners / Directors',
      'Passport-size photograph (digital copy)',
      'Recent Electricity Bill or Property Tax Receipt of business premises in Bengaluru',
      'Rent / Lease Agreement + Owner NOC (if rented or coworking space)',
      'Cancelled Cheque or Bank Statement (can also be updated post-approval)',
      'Partnership Deed / Certificate of Incorporation & Board Resolution (for firms/companies)',
    ],
    eligibilityAndRules: [
      'Businesses in Karnataka with annual aggregate turnover exceeding ₹40 Lakhs (goods) or ₹20 Lakhs (services).',
      'Mandatory for interstate sales, Amazon/Flipkart/Swiggy/Zomato sellers, and e-commerce operators regardless of turnover.',
      'Voluntary GST registration for B2B vendors, IT consultants, and agencies to claim Input Tax Credit (ITC) and work with enterprise clients.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Document Verification',
        detail: 'Share PAN, Aadhaar, and Bengaluru address proof via WhatsApp or email. We verify premise eligibility before submission.',
      },
      {
        step: '02',
        title: 'TRN & Form REG-01 Filing',
        detail: 'Our tax team generates your Temporary Reference Number (TRN), maps your HSN/SAC codes, and submits Form GST REG-01.',
      },
      {
        step: '03',
        title: 'Aadhaar Authentication & ARN',
        detail: 'Complete quick OTP-based Aadhaar authentication. Your Application Reference Number (ARN) is issued immediately.',
      },
      {
        step: '04',
        title: 'GSTIN Certificate Delivery',
        detail: 'We respond to any department clarifications and deliver your official 15-digit Karnataka GSTIN (starts with 29) and REG-06 certificate.',
      },
    ],
    packages: [
      {
        name: 'Proprietorship GST Registration',
        price: '₹1,499/-',
        cadence: 'One-time fee',
        highlighted: true,
        includes: [
          'Complete Form GST REG-01 filing',
          'Aadhaar OTP verification & ARN tracking',
          'HSN/SAC code consultation',
          'REG-06 Certificate & first login setup',
        ],
      },
      {
        name: 'Partnership / LLP / Pvt Ltd GST',
        price: '₹1,999/-',
        cadence: 'One-time fee',
        includes: [
          'Multi-partner / director KYC & DSC coordination',
          'Authorized signatory & resolution drafting',
          'Clarification response (REG-03/04) support',
          'REG-06 Certificate delivery',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does new GST registration take in Bangalore?',
        answer:
          'When Aadhaar authentication is completed smoothly and address documents are clear, Karnataka GSTIN is typically approved within 3 to 5 working days.',
      },
      {
        question: 'Can I register GST using a residential address or coworking space in Bengaluru?',
        answer:
          'Yes. Residential premises are accepted with an electricity bill and owner NOC, and Bengaluru coworking spaces are valid when supported by a coworking agreement, NOC, and utility bill.',
      },
      {
        question: 'Is ₹1,499/- the complete fee for Proprietorship GST registration?',
        answer:
          'Yes. There is no government fee charged on the GST portal, and ₹1,499/- covers our full end-to-end documentation review, application filing, and certificate delivery.',
      },
    ],
  },
  {
    slug: '/gst-return-filing-bangalore',
    id: 'gst-return-filing',
    shortTitle: 'GST Return Filing',
    navLabel: 'GST Filing',
    category: 'Tax & GST',
    priceBadge: '₹300/mo',
    turnaround: 'Same-Day Filing',
    heroSummary:
      'Accurate, on-time monthly GST return filing in Bengaluru starting at just ₹300/- per month. Avoid late fees, safeguard Input Tax Credit (ITC), and stay 100% compliant.',
    localRelevance:
      'Serving traders, IT freelancers, clinics, restaurants, and MSMEs across Whitefield, Marathahalli, Indiranagar, Electronic City, and Yelahanka with proactive deadline reminders and GSTR-2B reconciliation.',
    icon: FileText,
    image: MEDIA.gstCompliance,
    highlights: [
      'Monthly GST return plans starting at ₹300/- per month',
      'Complete GSTR-1, GSTR-3B & GSTR-2B ITC reconciliation',
      'Nil GST return filing to avoid ₹20–₹50/day late penalties',
      'Dedicated WhatsApp reminder before every 11th & 20th deadline',
    ],
    documentsRequired: [
      'GST Portal Login Credentials (Username & Password)',
      'Monthly Sales Invoices (B2B & B2C summary or Tally/Excel export)',
      'Monthly Purchase Invoices for Input Tax Credit (ITC) matching',
      'Bank statement summary or Credit/Debit notes (if applicable)',
    ],
    eligibilityAndRules: [
      'Every active GSTIN holder in India must file GSTR-1 and GSTR-3B even during months with zero sales (Nil Return).',
      'GSTR-1 due date is the 11th of every following month (or 13th under QRMP IFF); GSTR-3B is due on the 20th of the following month.',
      'Composition dealers must file CMP-08 quarterly by the 18th of the month following the quarter.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Share Monthly Invoices',
        detail: 'Send your sales & purchase Excel/PDF invoices via WhatsApp or email by the 5th of each month.',
      },
      {
        step: '02',
        title: 'GSTR-2B ITC Matching',
        detail: 'We reconcile your purchase bills against GSTR-2B so you never lose eligible Input Tax Credit or trigger notices.',
      },
      {
        step: '03',
        title: 'Tax Computation & Approval',
        detail: 'Receive a clear summary of output tax, eligible ITC, and net GST challan (if any) for your approval before filing.',
      },
      {
        step: '04',
        title: 'GSTR-1 & 3B Filing',
        detail: 'We file your returns ahead of deadline and share the official ARN acknowledgement receipts on WhatsApp & email.',
      },
    ],
    packages: [
      {
        name: 'Monthly GST Filing (Basic / Nil / Low Volume)',
        price: '₹300/-',
        cadence: 'Per month',
        highlighted: true,
        includes: [
          'GSTR-1 & GSTR-3B monthly filing',
          'Up to 15 B2B/B2C invoices or Nil return',
          'Deadline reminders before 11th & 20th',
          'Official ARN acknowledgement PDF',
        ],
      },
      {
        name: 'Business Growth GST Plan',
        price: '₹799/-',
        cadence: 'Per month',
        includes: [
          'Up to 100 invoices + GSTR-2B ITC reconciliation',
          'Challan generation & e-Invoice / e-Way Bill guidance',
          'Quarterly summary & vendor compliance check',
          'Priority tax advisor support',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is included in the ₹300/- monthly GST return filing plan?',
        answer:
          'Our ₹300/- per month plan covers timely preparation and filing of your monthly GSTR-1 and GSTR-3B returns for Nil returns or businesses with up to 15 invoices per month.',
      },
      {
        question: 'What happens if I miss filing a Nil GST return?',
        answer:
          'Even if you had zero transactions, missing the due date attracts daily late fees under CGST and SGST plus blocking of future e-Way Bills. Regular ₹300/month filing prevents penalties completely.',
      },
      {
        question: 'Can I switch from my previous consultant to BuzyIndia mid-year?',
        answer:
          'Yes. Share your GST portal credentials and previous filed returns—we audit pending months, reconcile your electronic credit ledger, and take over seamlessly.',
      },
    ],
  },
  {
    slug: '/passport-services-bangalore',
    id: 'passport-services',
    shortTitle: 'Passport Services',
    navLabel: 'Passport',
    category: 'Citizen & Employee',
    priceBadge: 'Fast Track',
    turnaround: 'Same-Day Application',
    heroSummary:
      'Error-free online passport application, renewal, Tatkaal slot booking, and Police Clearance Certificate (PCC) assistance for residents across Bengaluru.',
    localRelevance:
      'Tailored guidance for Bengaluru IT professionals, students, and families visiting PSK Lalbagh, PSK Marathahalli (Outer Ring Road), PSK Bellandur, and Regional Passport Office Koramangala.',
    icon: Plane,
    image: MEDIA.passportTravel,
    highlights: [
      'Fresh passport & 10-year renewal / re-issue filing',
      'Tatkaal appointment priority assistance & document check',
      'Address change, spouse name addition & ECNR endorsement',
      'Police Clearance Certificate (PCC) & minor passport support',
    ],
    documentsRequired: [
      'Aadhaar Card & PAN Card / Voter ID',
      'Proof of Birth (Birth Certificate / 10th Marks Card / PAN)',
      'Bengaluru Current Address Proof (Registered Rent Agreement, Bank Passbook, Gas/Electricity Bill, or Aadhaar)',
      'Old Original Passport (for Renewal, Damage, or Lost re-issue + FIR if lost)',
      '10th / Degree Certificate for ECNR eligibility',
    ],
    eligibilityAndRules: [
      'Applicants staying at a rented house in Bengaluru for less than 1 year must disclose all previous addresses within the past 12 months to avoid police verification holds.',
      'Registered rent agreement or nationalized bank passbook with photo is strongly preferred by Bengaluru Passport Seva Kendras.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Document Pre-Check',
        detail: 'We verify name spelling across Aadhaar, PAN, and 10th marks card so PSK counters do not reject your file.',
      },
      {
        step: '02',
        title: 'Portal Application & Fee',
        detail: 'Accurate Passport Seva form submission for Fresh, Renewal, or Tatkaal category with government fee processing.',
      },
      {
        step: '03',
        title: 'PSK Slot Booking',
        detail: 'Select the earliest convenient date at Marathahalli, Bellandur, or Lalbagh PSK and receive your printed appointment receipt.',
      },
      {
        step: '04',
        title: 'Police Verification Guidance',
        detail: 'Clear checklist of documents to keep ready for your local Bengaluru police station verification until dispatch.',
      },
    ],
    packages: [
      {
        name: 'Normal Fresh / Renewal Assistance',
        price: 'Consultancy + Govt Fee',
        cadence: '36 / 60 Pages',
        highlighted: true,
        includes: [
          'Complete Passport Seva form filling',
          'Document mismatch screening',
          'Nearest Bengaluru PSK slot booking',
          'Police verification checklist',
        ],
      },
      {
        name: 'Tatkaal / PCC / Correction Support',
        price: 'Priority Desk',
        cadence: 'Urgent Processing',
        includes: [
          'Priority Tatkaal slot monitoring',
          'Annexure F / verification affidavit guidance',
          'Name, DOB, or address modification filing',
          'End-to-end status tracking',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which Passport Seva Kendras in Bangalore can I book through your assistance?',
        answer:
          'We schedule appointments based on slot availability and your proximity to PSK Lalbagh, PSK Marathahalli, PSK Bellandur (Sai Arcade), or POPSK centers around Bengaluru.',
      },
      {
        question: 'Can IT employees living on rent in Whitefield apply without an updated Aadhaar address?',
        answer:
          'Yes, provided you have valid alternative Bengaluru address proof such as a 1-year registered rental agreement, postpaid mobile/broadband bill, or bank passbook with photo.',
      },
    ],
  },
  {
    slug: '/pf-withdrawal-bangalore',
    id: 'pf-withdrawal',
    shortTitle: 'PF Withdrawal',
    navLabel: 'PF Withdrawal',
    category: 'Citizen & Employee',
    priceBadge: 'Hassle-Free',
    turnaround: '7–15 Working Days',
    heroSummary:
      'Smooth EPF & Pension withdrawal, UAN activation, KYC rectification, and old employer PF transfer assistance for salaried professionals in Bengaluru.',
    localRelevance:
      'Specialized support for claims routed through Bengaluru EPFO regional offices (KR Puram / Whitefield, Koramangala, Peenya, Bommasandra, Yelahanka, and Electronic City).',
    icon: Wallet,
    highlights: [
      'Form 19 (Full PF), Form 10C (EPS Pension) & Form 31 (Advance)',
      'Fix Date of Exit missing, Father Name mismatch & UAN linking',
      'Merge multiple Member IDs from previous jobs into current UAN',
      'Aadhaar, PAN & Bank IFSC KYC verification support',
    ],
    documentsRequired: [
      'Active UAN (Universal Account Number) & Password (or UAN recovery details)',
      'Aadhaar Card linked with an active mobile number for OTP',
      'PAN Card (mandatory for avoiding higher TDS on <5 years service)',
      'Cancelled Cheque or Bank Passbook front page matching UAN name',
      'Relieving / Experience letter (if Date of Exit is not updated)',
    ],
    eligibilityAndRules: [
      'Full PF withdrawal (Form 19) is permitted after 2 months of unemployment or upon retirement.',
      'Advance withdrawal (Form 31) can be claimed while employed for medical, housing, marriage, or non-receipt of wages.',
      'Name, Date of Birth, and Father/Husband Name must match across Aadhaar, PAN, and EPFO records.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'UAN & Passbook Audit',
        detail: 'We inspect your EPFO Member Portal for unmerged previous companies, missing exit dates, or KYC errors.',
      },
      {
        step: '02',
        title: 'KYC & Transfer Rectification',
        detail: 'Submit Form 13 transfers or Joint Declaration corrections so your total PF balance consolidates cleanly.',
      },
      {
        step: '03',
        title: 'Online Claim Filing',
        detail: 'File Form 19, Form 10C, or Form 31 with verified bank cheque upload and Aadhaar e-Sign OTP.',
      },
      {
        step: '04',
        title: 'EPFO Settlement Tracking',
        detail: 'Track claim progress through KR Puram / Koramangala / Peenya EPFO until direct NEFT credit to your bank.',
      },
    ],
    packages: [
      {
        name: 'Standard PF Claim Filing',
        price: 'Transparent Quote',
        cadence: 'Per Claim',
        highlighted: true,
        includes: [
          'UAN inspection & KYC check',
          'Form 19 + Form 10C or Form 31 submission',
          'Bank cheque & e-Sign upload',
          'Settlement follow-up',
        ],
      },
      {
        name: 'Complex PF Fix & Multi-Company Merge',
        price: 'Custom Case',
        cadence: 'Full Resolution',
        includes: [
          'Old PF account transfer (Form 13)',
          'Joint Declaration / Name / DOB correction',
          'EPFO grievance (EPFiGMS) escalation',
          'Final withdrawal processing',
        ],
      },
    ],
    faqs: [
      {
        question: 'My previous Bangalore company closed or is not updating my Date of Exit. Can I still withdraw PF?',
        answer:
          'You can update the Date of Exit yourself on the UAN portal 2 months after the last contribution month, or submit supporting documentation through EPFO grievance if needed. We guide you through the exact steps.',
      },
      {
        question: 'How long does EPF withdrawal take to credit into my bank account?',
        answer:
          'Once KYC is approved and records match, Bengaluru EPFO offices typically settle Form 19/10C/31 claims within 7 to 15 working days.',
      },
    ],
  },
  {
    slug: '/msme-registration-bangalore',
    id: 'msme-registration',
    shortTitle: 'MSME Registration',
    navLabel: 'MSME / Udyam',
    category: 'Business Licenses',
    priceBadge: 'Same-Day',
    turnaround: '24–48 Hours',
    heroSummary:
      'Official Government Udyam MSME Registration in Bengaluru with accurate NIC activity codes, enabling collateral-free business loans, tender preference, and payment protection.',
    localRelevance:
      'Helping startups, SaaS agencies, traders, manufacturers, and service providers across Bengaluru obtain lifetime Udyam certificates recognized by Karnataka banks and DIC.',
    icon: Briefcase,
    highlights: [
      'Official Udyam Registration Number & QR-verified Certificate',
      'Accurate 5-digit NIC code selection for IT, retail & manufacturing',
      'Eligibility for Mudra, CGTMSE collateral-free loans & lower interest',
      'Protection against delayed buyer payments under MSME Samadhaan',
    ],
    documentsRequired: [
      'Aadhaar Card of Proprietor / Managing Partner / Director (linked to mobile)',
      'PAN Card of Business / Individual',
      'Business Bank Account Number & IFSC Code',
      'GSTIN (mandatory if your business already holds GST registration)',
      'Business commencement date & investment/turnover figures',
    ],
    eligibilityAndRules: [
      'Micro Enterprise: Investment up to ₹1 Crore and Annual Turnover up to ₹5 Crore.',
      'Small Enterprise: Investment up to ₹10 Crore and Annual Turnover up to ₹50 Crore.',
      'Medium Enterprise: Investment up to ₹50 Crore and Annual Turnover up to ₹250 Crore.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Activity & NIC Mapping',
        detail: 'We match your primary and secondary business activities in Bengaluru to official government NIC codes.',
      },
      {
        step: '02',
        title: 'Udyam Portal Submission',
        detail: 'Validate Aadhaar and PAN integration on the official Ministry of MSME Udyam portal.',
      },
      {
        step: '03',
        title: 'Certificate Generation',
        detail: 'Receive your lifetime-valid Udyam Registration Certificate ready for bank account opening and tenders.',
      },
    ],
    packages: [
      {
        name: 'Udyam MSME Registration',
        price: 'Fast Turnaround',
        cadence: 'Lifetime Validity',
        highlighted: true,
        includes: [
          'Official Udyam Registration Certificate',
          'Multi-NIC code classification',
          'PAN & GSTIN data sync',
          'PDF & printable copy delivery',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does MSME Udyam Registration require renewal every year?',
        answer:
          'No. Once issued, your Udyam Registration Number is valid for a lifetime, though updating annual turnover/investment details when ITR/GST syncs is recommended.',
      },
      {
        question: 'Do I need GST registration before applying for MSME in Bangalore?',
        answer:
          'Not necessarily if your turnover is below the GST exemption threshold. However, if you already hold a GSTIN, it must be linked during Udyam filing.',
      },
    ],
  },
  {
    slug: '/fssai-license-bangalore',
    id: 'fssai-license',
    shortTitle: 'FSSAI License',
    navLabel: 'FSSAI License',
    category: 'Business Licenses',
    priceBadge: 'FoSCoS Certified',
    turnaround: '5–10 Working Days',
    heroSummary:
      'Mandatory FSSAI Food License registration in Bengaluru for restaurants, cloud kitchens, Swiggy/Zomato food brands, bakeries, cafes, and packaged food businesses.',
    localRelevance:
      'Complete FoSCoS filing with Karnataka Food Safety department compliance across Bengaluru Urban & Rural jurisdictions—from Indiranagar cafes to Whitefield cloud kitchens.',
    icon: Utensils,
    image: MEDIA.licensingFoodTrade,
    highlights: [
      'Basic FSSAI Registration (Turnover up to ₹12 Lakhs/year)',
      'State FSSAI License (₹12 Lakhs to ₹20 Crore/year in Karnataka)',
      'Central FSSAI License for importers, exporters & large chains',
      'Kind of Business (KoB) mapping for Swiggy / Zomato onboarding',
    ],
    documentsRequired: [
      'PAN Card, Aadhaar Card & Photograph of Business Owner / Directors',
      'Bengaluru Premise Proof (Rent Agreement + Owner NOC + Electricity Bill)',
      'Food Category & Product List + Kitchen Layout Sketch (for State License)',
      'Form B Declaration, Partnership Deed / COI & Water Test Report (for State/Manufacturing)',
    ],
    eligibilityAndRules: [
      'Basic Registration (Form A): Petty food retailers, small bakeries, home kitchens, and startups with turnover below ₹12 Lakhs/annum.',
      'State License (Form B): Mid-sized restaurants, cloud kitchens, caterers, and distributors in Karnataka with turnover ₹12 Lakhs to ₹20 Crore.',
      'Mandatory 14-digit FSSAI number before listing on Swiggy, Zomato, Zepto, or Blinkit.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'License Tier & KoB Check',
        detail: 'We determine whether you need Basic, State, or Central FSSAI based on turnover, seating/storage, and food category.',
      },
      {
        step: '02',
        title: 'FoSCoS Documentation Prep',
        detail: 'Draft Form B, food safety declarations, and premise NOC paperwork tailored to Karnataka food inspectors.',
      },
      {
        step: '03',
        title: 'Online Portal Filing',
        detail: 'Submit application on the FoSCoS portal, pay statutory validity fees (1–5 years), and track inspection queries.',
      },
      {
        step: '04',
        title: '14-Digit License Delivery',
        detail: 'Download your official FSSAI Certificate ready for storefront display and food aggregator onboarding.',
      },
    ],
    packages: [
      {
        name: 'Basic FSSAI Registration',
        price: '1–5 Year Validity',
        cadence: 'Turnover < ₹12L',
        highlighted: true,
        includes: [
          'FoSCoS Form A filing',
          'Swiggy / Zomato KoB mapping',
          '14-digit FSSAI Registration Certificate',
        ],
      },
      {
        name: 'Karnataka State FSSAI License',
        price: '1–5 Year Validity',
        cadence: '₹12L – ₹20Cr',
        includes: [
          'Form B & Annexure drafting',
          'Food category & layout compliance',
          'Department query resolution',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I start a home cloud kitchen on Swiggy/Zomato in Bangalore with Basic FSSAI?',
        answer:
          'Yes, provided your expected annual turnover is under ₹12 Lakhs and your residential kitchen meets hygiene standards. Once turnover crosses ₹12 Lakhs, we help upgrade to a Karnataka State FSSAI License.',
      },
      {
        question: 'How many years can I apply for at once?',
        answer:
          'You can opt for 1, 2, 3, 4, or 5 years validity at the time of application to avoid annual renewal hassle.',
      },
    ],
  },
  {
    slug: '/trade-license-bangalore',
    id: 'trade-license',
    shortTitle: 'Trade License',
    navLabel: 'Trade License',
    category: 'Business Licenses',
    priceBadge: 'BBMP Approved',
    turnaround: '7–14 Working Days',
    heroSummary:
      'BBMP Trade License registration and annual renewal in Bengaluru for retail shops, commercial offices, clinics, salons, restaurants, and warehouses.',
    localRelevance:
      'Covering all 8 BBMP Zones in Bengaluru — Mahadevapura (Whitefield), East, South, West, Bommanahalli, Yelahanka, Rajarajeshwari Nagar, and Dasarahalli.',
    icon: Building2,
    image: MEDIA.licensingFoodTrade,
    highlights: [
      'New BBMP Trade License & annual renewal before March 31st',
      'Commercial zoning & road-width compliance verification',
      'PID / Khata & BBMP property tax receipt verification',
      'Health Officer / Ward inspection coordination',
    ],
    documentsRequired: [
      'Applicant PAN, Aadhaar & Passport Photo',
      'Commercial Rental / Lease Agreement with Owner Consent',
      'Latest BBMP Property Tax Paid Receipt & Khata / PID Number',
      'Building Sanction Plan / Road Width Confirmation (for commercial zoning)',
      'Adjacent Neighbour NOC & Fire/Pollution NOC (if applicable for clinics/restaurants)',
    ],
    eligibilityAndRules: [
      'Mandatory under the Karnataka Municipal Corporations Act for any commercial premise operating within BBMP limits.',
      'Trade licenses expire on March 31st every year and must be renewed in February–March to avoid heavy BBMP late penalties.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'BBMP Zone & Property Check',
        detail: 'Verify your premise PID number, commercial tax status, and BBMP zoning applicability before paying fees.',
      },
      {
        step: '02',
        title: 'Document & NOC Compilation',
        detail: 'Prepare commercial lease, owner consent, and trade category classification under BBMP schedule.',
      },
      {
        step: '03',
        title: 'BBMP Portal Application',
        detail: 'Submit online application on the BBMP Trade License portal and process municipal fee challan.',
      },
      {
        step: '04',
        title: 'Certificate Approval',
        detail: 'Coordinate with the concerned BBMP Health Inspector if inspection is scheduled and deliver your Trade License.',
      },
    ],
    packages: [
      {
        name: 'New BBMP Trade License',
        price: 'All 8 BBMP Zones',
        cadence: 'Annual Statutory Fee Extra',
        highlighted: true,
        includes: [
          'PID & zoning eligibility check',
          'Online BBMP portal submission',
          'Challan & inspection coordination',
          'Trade License PDF delivery',
        ],
      },
      {
        name: 'BBMP Trade License Renewal',
        price: 'Quick Renewal',
        cadence: 'Annual Compliance',
        includes: [
          'Existing license lookup & tax check',
          'Online renewal fee processing',
          'Updated FY certificate download',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a BBMP Trade License mandatory for small shops and offices in Bangalore?',
        answer:
          'Yes. Any physical commercial shop, clinic, restaurant, salon, or office operating within BBMP jurisdiction must hold an active BBMP Trade License.',
      },
      {
        question: 'When should I renew my Bangalore BBMP Trade License?',
        answer:
          'BBMP Trade Licenses follow the financial year and must be renewed annually before March 31st to avoid 25% to 100% penalty slabs.',
      },
    ],
  },
  {
    slug: '/shop-license-bangalore',
    id: 'shop-license',
    shortTitle: 'Shop & Establishment',
    navLabel: 'Shop License',
    category: 'Business Licenses',
    priceBadge: 'Form C (5-Year)',
    turnaround: '2–5 Working Days',
    heroSummary:
      'Fast Karnataka Shop & Commercial Establishment Registration (Form C) in Bengaluru via the e-Karmika Labour Department portal — essential for legal operations & current bank accounts.',
    localRelevance:
      'Recognized by all public and private banks across Bengaluru for Current Account opening and required within 30 days of opening any office, retail outlet, or startup.',
    icon: Store,
    image: MEDIA.licensingFoodTrade,
    highlights: [
      'Official Karnataka Labour Dept Form C Registration Certificate',
      'Accepted by HDFC, ICICI, SBI, Axis & Kotak for Current Accounts',
      'Applicable for IT companies, retail stores, clinics & startups',
      '5-year validity & employee headcount amendment filing',
    ],
    documentsRequired: [
      'Owner / Employer PAN Card, Aadhaar Card & Photo',
      'Business Address Proof (Rental Agreement + Electricity Bill in Bengaluru)',
      'Photo of Shop / Office Entrance showing Business Name Board in Kannada & English',
      'Employee count & salary details (if hiring staff)',
      'Partnership Deed / Certificate of Incorporation (if non-proprietorship)',
    ],
    eligibilityAndRules: [
      'Mandatory under the Karnataka Shops and Commercial Establishments Act, 1961 within 30 days of starting business.',
      'Shops and offices in Bengaluru must display their business name prominently in Kannada (minimum 60% rule as per BBMP/Karnataka norms) on the signboard photo uploaded.',
    ],
    processSteps: [
      {
        step: '01',
        title: 'e-Karmika Eligibility Check',
        detail: 'Verify your establishment category, employee headcount, and Kannada/English signboard photo requirement.',
      },
      {
        step: '02',
        title: 'Online Portal Filing',
        detail: 'Submit Form A application on the Karnataka Labour Department e-Karmika portal with digital uploads.',
      },
      {
        step: '03',
        title: 'Form C Certificate Issue',
        detail: 'Obtain your official digitally signed Form C Certificate within 2–5 working days for bank & compliance use.',
      },
    ],
    packages: [
      {
        name: 'Shop & Establishment (0–9 Employees)',
        price: '5-Year Validity',
        cadence: 'Karnataka e-Karmika',
        highlighted: true,
        includes: [
          'Complete Form A filing on e-Karmika',
          'Signboard & document pre-verification',
          'Official Form C Certificate PDF',
        ],
      },
      {
        name: 'Corporate / 10+ Employees Establishment',
        price: '5-Year Validity',
        cadence: 'Labour Compliance',
        includes: [
          'Multi-employee register mapping',
          'Statutory holiday & working hours compliance',
          'Form C Certificate & renewal tracking',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do IT startups and coworking offices in Bengaluru also need a Shop & Establishment License?',
        answer:
          'Yes. Commercial offices, software companies, consultancies, and agencies fall under "Commercial Establishments" in Karnataka and require Form C registration.',
      },
      {
        question: 'Can I open a Current Bank Account in Bangalore with a Shop & Establishment Certificate?',
        answer:
          'Yes. Form C issued by the Karnataka Labour Department is one of the primary KYC proofs accepted by banks in Bengaluru for opening a business current account.',
      },
    ],
  },
];

export const ADDITIONAL_SERVICES = [
  {
    id: 'income-tax',
    title: 'Income Tax & ITR Filing',
    description: 'Accurate ITR-1 to ITR-4 filing, capital gains computation, and tax planning for salaried individuals & Bengaluru business owners.',
    icon: Receipt,
  },
  {
    id: 'pan-card',
    title: 'PAN Card Services',
    description: 'New PAN application, name/DOB corrections, Aadhaar-PAN linking, and duplicate card dispatch across Karnataka.',
    icon: CreditCard,
  },
  {
    id: 'bank-loans',
    title: 'Business & Home Loans',
    description: 'Project report preparation, CMA data, and Mudra / MSME / Home Loan processing with leading banks.',
    icon: Landmark,
  },
  {
    id: 'insurance',
    title: 'Health, Life & Commercial Insurance',
    description: 'Term life, family health, motor, and shopkeeper/office protection policies tailored to your budget.',
    icon: HeartHandshake,
  },
];

export const BENGALURU_AREAS = [
  {
    zone: 'East Bengaluru',
    areas: ['Whitefield', 'ITPL & Brookefield', 'Marathahalli', 'KR Puram', 'Varthur', 'Hoodi'],
    note: 'Walk-in consultations available at our Whitefield office.',
  },
  {
    zone: 'South & Tech Corridor',
    areas: ['Koramangala', 'HSR Layout', 'Bellandur', 'Sarjapur Road', 'Electronic City', 'BTM Layout'],
    note: 'Same-day WhatsApp document pickup & digital portal filing.',
  },
  {
    zone: 'Central & West Bengaluru',
    areas: ['Indiranagar', 'MG Road', 'Jayanagar', 'JP Nagar', 'Rajajinagar', 'Malleshwaram'],
    note: 'Full BBMP zone & Karnataka Labour Department coverage.',
  },
  {
    zone: 'North Bengaluru',
    areas: ['Hebbal', 'Yelahanka', 'Manyata Tech Park', 'RT Nagar', 'Sahakara Nagar', 'Devanahalli'],
    note: 'End-to-end GST, FSSAI, Trade & MSME filings.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Karthik Reddy',
    role: 'Founder, RedLeaf Specialty Roasters',
    location: 'Indiranagar, Bengaluru',
    service: 'GST Registration + FSSAI + BBMP Trade License',
    quote:
      'Before launching our cafe in Indiranagar, BuzyIndia handled our new GST registration at ₹1,499/-, State FSSAI license, and BBMP Trade License in one coordinated workflow without a single follow-up headache.',
  },
  {
    name: 'Priya Nair',
    role: 'Proprietor, PixelCraft Digital',
    location: 'Whitefield, Bengaluru',
    service: 'Monthly GST Filing (₹300/mo) & Shop License',
    quote:
      'Their ₹300/- monthly GST return service is transparent and punctual. Every 10th of the month I receive a reminder on WhatsApp and get my GSTR-1 and GSTR-3B acknowledgements before the deadline.',
  },
  {
    name: 'Raghavendra Kulkarni',
    role: 'Senior Software Engineer',
    location: 'Bellandur, Bengaluru',
    service: 'PF Withdrawal & Passport Renewal',
    quote:
      'My PF transfer from two previous companies was stuck due to a Date of Exit mismatch. BuzyIndia resolved the UAN issue and got my Form 19 claim settled cleanly.',
  },
];

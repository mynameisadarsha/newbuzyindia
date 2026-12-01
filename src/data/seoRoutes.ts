export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  serviceName: string;
  priceText?: string;
  priceNumeric?: string;
  areaServed: string;
}

export const SITE_URL = 'https://www.buzyindia.com';

export const BUSINESS_CONTACT = {
  name: 'BuzyIndia',
  legalName: 'BuzyIndia Business & Tax Consultancy',
  phone: '9964193385',
  phoneFormatted: '+91 99641 93385',
  email: 'info@buzyindia.com',
  address: 'Whitefield, Bengaluru, Karnataka 560066',
  locality: 'Whitefield, Bengaluru',
  region: 'Karnataka',
  postalCode: '560066',
  website: 'www.buzyindia.com',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
};

export const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  '/': {
    path: '/',
    title: 'BuzyIndia – GST Registration ₹1499 & Business Compliance Bangalore',
    description:
      'Trusted business compliance & tax consultant in Bengaluru. New GST registration at Rs 1499/-, monthly GST return filing at Rs 300/-, BBMP trade, FSSAI, Shop Act, MSME, PF & Passport services.',
    keywords:
      'GST registration Bangalore, GST return filing Bengaluru, BuzyIndia Whitefield, BBMP trade license Bangalore, FSSAI license Bengaluru, shop and establishment license Karnataka, MSME registration Bangalore, PF withdrawal consultant Bengaluru',
    h1: 'GST, Business Licensing & Tax Compliance in Bengaluru',
    serviceName: 'Business Registration & Compliance Consultancy',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/gst-registration-bangalore': {
    path: '/gst-registration-bangalore',
    title: 'GST Registration in Bangalore at Rs 1499/- | BuzyIndia Bengaluru',
    description:
      'Get new GST registration in Bangalore / Bengaluru at just Rs 1499/-. Fast 3-5 day GSTIN approval for Proprietorship, Partnership, LLP & Pvt Ltd with expert CA support in Whitefield & across Bengaluru.',
    keywords:
      'GST registration Bangalore, new GST registration Bengaluru, GST registration fees 1499 Bangalore, GSTIN consultant Whitefield, GST number apply online Bengaluru',
    h1: 'New GST Registration in Bangalore at ₹1,499/-',
    serviceName: 'New GST Registration in Bangalore',
    priceText: '₹1,499/-',
    priceNumeric: '1499',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/gst-return-filing-bangalore': {
    path: '/gst-return-filing-bangalore',
    title: 'GST Return Filing in Bangalore at Rs 300/Month | BuzyIndia',
    description:
      'Affordable monthly GST return filing in Bangalore starting at Rs 300/-. Timely GSTR-1, GSTR-3B, GSTR-2B ITC reconciliation & Nil return filing by experienced tax consultants in Bengaluru.',
    keywords:
      'GST return filing Bangalore, monthly GST filing 300 Bengaluru, GSTR 1 GSTR 3B filing Bangalore, GST consultant Bengaluru, ITC reconciliation Bangalore',
    h1: 'Monthly GST Return Filing in Bangalore at ₹300/-',
    serviceName: 'Monthly GST Return Filing in Bangalore',
    priceText: '₹300/month',
    priceNumeric: '300',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/passport-services-bangalore': {
    path: '/passport-services-bangalore',
    title: 'Passport Services in Bangalore – New, Renewal & Tatkaal | BuzyIndia',
    description:
      'Fast passport application assistance in Bangalore / Bengaluru. New passport, renewal, Tatkaal slot booking, address correction & PCC support for Lalbagh, Marathahalli & Bellandur PSKs.',
    keywords:
      'passport services Bangalore, passport agent Bengaluru, passport renewal Whitefield, Tatkaal passport Bangalore, PSK appointment Bangalore, police clearance certificate Bengaluru',
    h1: 'Passport Application & Renewal Services in Bangalore',
    serviceName: 'Passport Services in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/pf-withdrawal-bangalore': {
    path: '/pf-withdrawal-bangalore',
    title: 'PF Withdrawal Consultant in Bangalore – EPF Form 19 & 10C | BuzyIndia',
    description:
      'Hassle-free EPF & PF withdrawal in Bangalore. Assistance with Form 19, Form 10C, Form 31, UAN KYC updates, employer transfer & name mismatch resolution across Bengaluru EPFO offices.',
    keywords:
      'PF withdrawal Bangalore, EPF withdrawal consultant Bengaluru, UAN KYC fix Bangalore, PF settlement agent Whitefield, Form 19 Form 10C help Bengaluru',
    h1: 'EPF & PF Withdrawal Assistance in Bangalore',
    serviceName: 'EPF & PF Withdrawal Services in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/msme-registration-bangalore': {
    path: '/msme-registration-bangalore',
    title: 'MSME / Udyam Registration in Bangalore & Bengaluru | BuzyIndia',
    description:
      'Register your business under MSME Udyam in Bangalore. Quick online Udyam certificate, NIC code mapping, government subsidy & collateral-free loan eligibility support in Bengaluru.',
    keywords:
      'MSME registration Bangalore, Udyam registration Bengaluru, MSME certificate online Karnataka, small business registration Whitefield Bangalore',
    h1: 'MSME & Udyam Registration in Bangalore',
    serviceName: 'MSME Udyam Registration in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/fssai-license-bangalore': {
    path: '/fssai-license-bangalore',
    title: 'FSSAI Food License Registration in Bangalore & Bengaluru | BuzyIndia',
    description:
      'Apply for Basic, State, or Central FSSAI Food License in Bangalore. Fast FoSCoS filing for cloud kitchens, restaurants, cafes, bakeries & food brands across Bengaluru.',
    keywords:
      'FSSAI license Bangalore, food license registration Bengaluru, FoSCoS registration Karnataka, cloud kitchen FSSAI Bangalore, state food license Bengaluru',
    h1: 'FSSAI Food License Registration in Bangalore',
    serviceName: 'FSSAI Food License Registration in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/trade-license-bangalore': {
    path: '/trade-license-bangalore',
    title: 'BBMP Trade License Registration & Renewal in Bangalore | BuzyIndia',
    description:
      'Complete BBMP Trade License registration & annual renewal in Bangalore. Zoning check, Khata verification & municipal approval for shops, offices, clinics & restaurants in Bengaluru.',
    keywords:
      'BBMP trade license Bangalore, trade license renewal Bengaluru, municipal business license Whitefield, BBMP trade certificate online Bangalore',
    h1: 'BBMP Trade License Registration in Bangalore',
    serviceName: 'BBMP Trade License Registration in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
  '/shop-license-bangalore': {
    path: '/shop-license-bangalore',
    title: 'Shop & Establishment License in Bangalore (Karnataka e-Karmika) | BuzyIndia',
    description:
      'Get Karnataka Shop & Establishment (Form C) Labour License in Bangalore via e-Karmika portal. Mandatory registration for offices, retail shops, startups & current bank account opening.',
    keywords:
      'shop and establishment license Bangalore, shop act registration Bengaluru, Form C labour license Karnataka, e-Karmika registration Bangalore',
    h1: 'Shop & Establishment License (Form C) in Bangalore',
    serviceName: 'Shop & Establishment License in Bangalore',
    areaServed: 'Bengaluru, Karnataka',
  },
};

export const ALL_SEO_ROUTES = Object.values(ROUTE_SEO);

export type BrandCategory =
  | 'tech-digital'
  | 'media-film'
  | 'luxury-lifestyle'
  | 'finance-civic'
  | 'education';

export interface BrandMetaItem {
  label: string;
  value: string;
}

export interface BrandContact {
  email?: string;
  secondaryEmail?: string;
  phone?: string;
  location: string;
}

export interface BrandProfile {
  id: string;
  index: string;
  domain: string;
  url: string;
  name: string;
  legalName?: string;
  tagline: string;
  category: BrandCategory;
  categoryLabel: string;
  statusBadge: string;
  leadershipNote?: string;
  accent: string;
  /** Website screenshot in public/brand-images/ (1200×675). */
  image: string;
  summary: string;
  explanation: string[];
  offerings: string[];
  metrics: BrandMetaItem[];
  transparencyNote?: string;
  contact: BrandContact;
}

export const BRAND_CATEGORIES: { label: string; value: 'all' | BrandCategory }[] = [
  { label: 'ALL WEBSITES', value: 'all' },
  { label: 'TECH & DIGITAL', value: 'tech-digital' },
  { label: 'MEDIA & FILM', value: 'media-film' },
  { label: 'LUXURY & LIFESTYLE', value: 'luxury-lifestyle' },
  { label: 'FINANCE & CIVIC', value: 'finance-civic' },
  { label: 'EDUCATION', value: 'education' },
];

/**
 * Verified brand and website profiles analyzed directly from each live web property.
 * Ordered alphabetically by domain for quick lookup and reference parity.
 */
export const brands: BrandProfile[] = [
  {
    id: 'fairclaimfoundation',
    image: '/brand-images/fairclaim.jpg',
    index: '01',
    domain: 'fairclaimfoundation.org',
    url: 'https://www.fairclaimfoundation.org/',
    name: 'Fairclaim Foundation',
    legalName: 'FAIRCLAIM FOUNDATION',
    tagline: 'A fairer future. Built together.',
    category: 'finance-civic',
    categoryLabel: 'Civic & Public Interest',
    statusBadge: 'Proposed / Pre-Registration',
    accent: '#2563EB',
    summary:
      'A civic-purpose initiative dedicated to making fairness easier to understand and pursue through public education, constructive dialogue, and equitable opportunity.',
    explanation: [
      'Fairclaim Foundation focuses on lowering complexity around everyday civic and administrative processes so people can understand their options and participate with dignity. Its website outlines a three-stage intended approach—Listen, Understand, and Connect—anchored by four principles: procedural fairness, community dignity, open collaboration, and responsible stewardship.',
      'The platform details four proposed areas of work: Community Equity & Access, Public Education & Civic Understanding, Community Dialogue & Mediation, and Fairness Research & Policy Insight. Visitors can also support the initiative online via a Razorpay checkout (cards, UPI, net banking, wallets) or quick UPI QR scan-and-pay with WhatsApp receipt confirmation starting from ₹100.',
    ],
    offerings: [
      'Community equity & access pathways (proposed focus area)',
      'Public education & plain-language civic explainers (proposed)',
      'Voluntary community dialogue & mediation frameworks (proposed)',
      'Fairness research & policy insight publications (proposed)',
      'Online Razorpay & UPI QR donation flow with WhatsApp confirmation',
    ],
    metrics: [
      { label: 'Focus Pillars', value: '4 Proposed Areas' },
      { label: 'Intended Model', value: 'Listen · Understand · Connect' },
      { label: 'Donation Floor', value: '₹100 Min (UPI / Card)' },
    ],
    transparencyNote:
      'Explicitly discloses that registration status, leadership, and operating programs are still being confirmed; content is informational rather than legal advice or 80G tax-exempt certified.',
    contact: {
      location: 'Public contact gateway via fairclaimfoundation.org/contact',
    },
  },
  {
    id: 'sicoinx-com',
    image: '/brand-images/sicoin.jpg',
    index: '02',
    domain: 'sicoinx.com',
    url: 'https://www.sicoinx.com/',
    name: 'SI Coin (SICOINX) — Global Portal',
    legalName: 'SI Coin Ecosystem Foundation',
    tagline: 'A Clearer Way to Explore Digital Value.',
    category: 'tech-digital',
    categoryLabel: 'Digital Asset Ecosystem',
    statusBadge: 'Testnet Preview',
    accent: '#2563EB',
    summary:
      'Primary international portal for the SI Coin (SICOINX) digital asset ecosystem, combining verified Solana (SPL) tokenomics, audited reference pricing, and strict non-custodial wallet tooling.',
    explanation: [
      'Engineered to replace opaque crypto marketing with mathematical accountability, SI Coin publishes transparent supply rules for the SI Token on Solana (SPL): a fixed 1,000,000,000 SI total supply, $0.005 USD launch reference price, and an initial DEX pool of 1,200,000 SI paired with $6,000 USD liquidity (USDT / SOL). Allocations reconcile to 100% across Liquidity Pool (30%), Ecosystem & User Rewards (25%), Public Sale/Presale (20%), Team & Founders Locked/Vested (15%), and Marketing & Partnerships (10%).',
      'The platform features an interactive decimal-precise USD ↔ SI valuation calculator, audited historical price telemetry, a technical whitepaper ("Architecture for Verifiable Financial Transparency"), an 18+ software/hardware/agent wallet directory and comparison tool, and cryptographic challenge-nonce wallet linking without ever touching private keys or seed phrases.',
    ],
    offerings: [
      'Solana (SPL) tokenomics: 1B fixed supply & 5 reconciled allocations',
      'Audited reference valuation feed & interactive USD ↔ SI calculator',
      'Non-custodial challenge-nonce wallet verification (zero seed phrase storage)',
      'Directory & comparison matrix for 18+ Web3, hardware & agent wallets',
      'Technical whitepaper, Sepolia testnet preview & governance roadmap',
    ],
    metrics: [
      { label: 'Total Supply', value: '1,000,000,000 SI' },
      { label: 'Launch Reference', value: '$0.005 USD / SI' },
      { label: 'Initial DEX Pool', value: '1.2M SI · $6,000 USD' },
    ],
    transparencyNote:
      'Currently presented as a testnet preview; displayed reference prices are strictly informational metrics, not executable exchange quotes or guaranteed yield promises.',
    contact: {
      email: 'info@sicoin.org',
      location: 'Global Web Portal · sicoinx.com',
    },
  },
  {
    id: 'sicoinx-in',
    image: '/brand-images/sicoin.jpg',
    index: '03',
    domain: 'sicoinx.in',
    url: 'https://www.sicoinx.in/',
    name: 'SI Coin (SICOINX) — India Portal',
    legalName: 'SI Coin Ecosystem Foundation',
    tagline: 'A Clearer Way to Explore Digital Value.',
    category: 'tech-digital',
    categoryLabel: 'India Web3 Portal',
    statusBadge: 'India Portal · Mirror',
    accent: '#0D9488',
    summary:
      'Dedicated Indian regional domain for the SI Coin (SICOINX) ecosystem, providing domestic access to the full SI platform with dual USD/INR telemetry and Indian banking/KYC support.',
    explanation: [
      'sicoinx.in serves the identical SI Coin (SICOINX) React platform under India’s .in domain, giving Indian participants streamlined access to verified Solana (SPL) tokenomics, the live valuation calculator, historical telemetry, whitepaper, and non-custodial wallet safety tools.',
      'Inside the account and dashboard flows, the portal supports dual USD and INR reference balances, Indian 11-character IFSC bank account validation, KYC document verification workflows, and Razorpay (UPI / Card) integration rails while enforcing the same non-custodial guarantees and risk disclosures as sicoinx.com.',
    ],
    offerings: [
      'Full mirror of the 1B SI Solana (SPL) ecosystem & reference price telemetry',
      'Dual USD & INR balance display and real-time conversion estimation',
      'Integrated Indian KYC verification & 11-character IFSC bank validation',
      'Razorpay UPI & Card payment integration inside user dashboard flows',
      'Non-custodial Web3 wallet linking & multi-wallet comparison tools',
    ],
    metrics: [
      { label: 'Regional Focus', value: 'India (.in Portal)' },
      { label: 'Currency Support', value: 'USD & INR Telemetry' },
      { label: 'Compliance Rails', value: 'KYC · IFSC · Razorpay' },
    ],
    transparencyNote:
      'Operates in tandem with sicoinx.com under the SI Coin Ecosystem Foundation with identical non-custodial boundaries and non-speculative risk disclosures.',
    contact: {
      email: 'info@sicoin.org',
      location: 'India Regional Portal · sicoinx.in',
    },
  },
  {
    id: 'vibemedianetworks',
    image: '/brand-images/vibemedia.jpg',
    index: '04',
    domain: 'vibemedianetworks.in',
    url: 'https://www.vibemedianetworks.in/',
    name: 'Vibe Media Networks',
    legalName: 'VIBE MEDIA NETWORKS',
    tagline: 'Connecting Creators, Brands & Career Opportunities.',
    category: 'media-film',
    categoryLabel: 'Talent & Media Scouting Agency',
    statusBadge: 'Active Agency · Hiring',
    accent: '#DB2777',
    summary:
      'A Tamil Nadu-headquartered Digital Talent & Media Scouting Agency connecting video creators with brand sponsorships while operating pan-India remote, telecalling, and freelance career pipelines.',
    explanation: [
      'Vibe Media Networks works across two interconnected pillars: commercial creator representation and decentralized media employment. On the media side, its scouting team discovers and represents breakthrough YouTube, Instagram, and streaming talent, managing audience audits, onboarding agreements, and ROI-driven brand sponsorship campaigns.',
      'On the talent-operations side, the agency actively recruits across five structured tracks nationwide: Marketing & Brand Partnerships, Telecalling & Client Outreach, Part-Time roles (3–5 hours daily), 100% Remote Work From Home (WFH) roles across all Indian states, and project-based Freelancing Gigs for video editors, thumbnail designers, copywriters, and content strategists.',
    ],
    offerings: [
      'Digital Talent Scouting & Creator Management (YouTube, Instagram, streamers)',
      'End-to-end Influencer Marketing & Commercial Brand Partnerships',
      'Pan-India Work From Home (WFH), Telecalling & Part-Time Career Openings',
      'Freelancing Media Gigs for video editors, designers & copywriters',
      'Centralized 4-step application & screening portal (24–48 hr review)',
    ],
    metrics: [
      { label: 'Core Divisions', value: '4 Agency Verticals' },
      { label: 'Career Tracks', value: '5 Open Categories' },
      { label: 'Review SLA', value: '24–48 Business Hours' },
    ],
    contact: {
      location: 'Tamil Nadu, India (Pan-India & Global Remote)',
    },
  },
  {
    id: 'vkgold',
    image: '/brand-images/vkgold.jpg',
    index: '05',
    domain: 'vkgold.in',
    url: 'https://vkgold.in/',
    name: 'VK GOLD',
    legalName: 'VK GOLD',
    tagline: 'Unlock More Value From Your Gold. Redeem. Re-Pledge. Get More Value.',
    category: 'finance-civic',
    categoryLabel: 'Gold Loan Advisory',
    statusBadge: 'Advisory Service',
    accent: '#AD761E',
    summary:
      'Specialized consultation and coordination service dedicated strictly to gold loan redemption, revaluation, re-pledging, and existing loan transfers across banks, NBFCs, and pawn shops.',
    explanation: [
      'VK GOLD helps households with active pledged gold ornaments avoid permanently selling heirloom gold when facing high interest slabs or under-valued older pledges. Through a six-stage guided workflow, the team assists borrowers in understanding closure dues, coordinating pledge redemption at existing lenders, assessing verified weight and purity, and transitioning to clearer re-pledge terms that may unlock net eligible additional liquidity.',
      'The site includes an interactive INR Gold Loan Benefit Estimator calculating net cash after settlement and applicable charges alongside an apples-to-apples comparable-principal annual interest comparison. Public forms follow strict data minimization and never ask for Aadhaar, PAN, OTPs, or banking credentials online.',
    ],
    offerings: [
      'Gold Loan Redemption & branch closure coordination (Banks, NBFCs & Pawn)',
      'Gold Loan Re-Pledging & Loan Transfer Assistance without selling ornaments',
      'Gold Revaluation & Net Additional Cash Eligibility Consultation',
      'Comparable-principal Gold Loan Interest Reduction analysis',
      'Interactive INR Benefit Calculator flagging shortfalls & total interest exposure',
    ],
    metrics: [
      { label: 'Process Structure', value: '6 Guided Stages' },
      { label: 'Service Scope', value: 'Redemption · Re-Pledge · Transfer' },
      { label: 'Data Policy', value: 'Zero Online ID / OTP Collection' },
    ],
    transparencyNote:
      'Explicitly discloses it is not a jewellery retailer, gold buyer, licensed bank, or NBFC; calculator numbers are illustrative and final loan terms depend on verified assessment and lender policy.',
    contact: {
      location: 'Consultation requests via vkgold.in/contact',
    },
  },
  {
    // The website was not online when this was added. Fill in the details once it is.
    id: 'vkiasacademy',
    image: '/brand-images/vkiasacademy.jpg',
    index: '06',
    domain: 'vkiasacademy.com',
    url: 'https://vkiasacademy.com/',
    name: 'VK IAS Academy',
    tagline: 'Details coming soon.',
    category: 'education',
    categoryLabel: 'IAS Academy',
    statusBadge: 'Coming Soon',
    accent: '#7C3AED',
    summary: 'VK IAS Academy is a new brand in the portfolio. Its website and course details are coming soon.',
    explanation: [],
    offerings: [],
    metrics: [],
    contact: {
      location: 'Details coming soon at vkiasacademy.com',
    },
  },
  {
    id: 'vkperfumes',
    image: '/brand-images/vkperfumes.jpg',
    index: '07',
    domain: 'vkperfumes.in',
    url: 'https://www.vkperfumes.in/',
    name: 'VK Perfumes',
    legalName: 'VK Perfumes Manufacturing Private Limited',
    tagline: 'Crafted with character. Made to be remembered.',
    category: 'luxury-lifestyle',
    categoryLabel: 'Haute Parfumerie & B2B OEM',
    statusBadge: 'Pre-Launch & B2B OEM',
    accent: '#0D9488',
    summary:
      'Tamil Nadu-based luxury fragrance house and turn-key private-label contract manufacturer uniting regional South Indian botanicals with cleanroom European perfumery science.',
    explanation: [
      'Operating from an integrated distillation and research campus in Tamil Nadu, VK Perfumes harvests and processes regional botanical treasures—GI-tagged Madurai Malli (Sambac Jasmine), sun-cured Pollachi Bourbon Vanilla, Coonoor mountain green tea, and Cuddalore vetiver—using supercritical CO₂ extraction, low-thermal cold enfleurage, and copper vacuum alembics backed by GC-MS fingerprinting.',
      'In pre-launch showcase, the house presents five sculptural signature collections (₹8,800–₹14,500): Imperial Oud & Smoked Musk (28% Extrait), Madurai Jasmine Lumière (24% EDP Intense), Coromandel Oceanic Mist (20% EDP), Soleil de Coonoor Citrus (22% EDP), and Velours Vanilla & Spiced Amber (30% Extrait). For B2B brands and hospitality groups, its Class 10,000 cleanrooms, 60-day 14°C nitrogen maceration vaults, and -4°C cryo-filtration lines deliver IFRA 51st & cGMP-compliant private-label manufacturing.',
    ],
    offerings: [
      '5 Pre-Launch Signature Collections (20% EDP to 30% Extrait, ₹8,800–₹14,500)',
      'Turn-key B2B OEM & Private-Label Manufacturing (500–1,000+ unit MOQ)',
      'Botanical Extraction: Supercritical CO₂, Cold Enfleurage & Vacuum Alembics',
      'Class 10,000 cleanrooms, GC-MS QA, 60-day maceration & IFRA dossiers',
      'Custom low-iron crystal flacons, magnetic caps & rigid linen boxes',
    ],
    metrics: [
      { label: 'Launch Showcase', value: '5 Haute Collections' },
      { label: 'Production Roadmap', value: '8 Stages · 16 Weeks' },
      { label: 'Private Label MOQ', value: 'From 500–1,000 Units' },
    ],
    contact: {
      email: 'enquiries@vkperfume.com',
      secondaryEmail: 'privatelabel@vkperfume.com',
      phone: '+91 90876 15708',
      location: 'Fragrance Campus, Tamil Nadu, India',
    },
  },
  {
    id: 'vksfilm',
    image: '/brand-images/vksfilm.jpg',
    index: '08',
    domain: 'vksfilm.com',
    url: 'https://www.vksfilm.com/',
    name: 'VKS Film Production',
    legalName: 'VKS FILM PRODUCTION',
    tagline: "We don't just make films. We create magic.",
    category: 'media-film',
    categoryLabel: 'Film Production House',
    statusBadge: 'Led by S. Vijay Krishnan',
    leadershipNote: 'Producer: S. Vijay Krishnan',
    accent: '#D91A3C',
    summary:
      'Film production and visual storytelling studio led by producer S. Vijay Krishnan, guiding creative projects from initial concept through cinematography and post-production.',
    explanation: [
      'Also searched as VKS Films, VKS Film Production was built around the philosophy that every idea carries a story waiting to be seen—treating each project as a visual canvas where imagination, colour, and technical discipline meet under producer S. Vijay Krishnan.',
      'The studio provides end-to-end execution across six core filmmaking disciplines: full-scale Film Production from first page to final wrap, Creative Direction shaping tone and visual rhythm, Cinematography capturing light and atmosphere, Post-Production uniting editorial pacing, sound, and colour, Promotional Films, and Visual Storytelling.',
    ],
    offerings: [
      'End-to-end Film Production led by Producer S. Vijay Krishnan',
      'Creative Direction defining tone, colour palette & visual language',
      'Cinematography focused on light, lens craft & atmospheric storytelling',
      'Post-Production combining editing, sound design, pacing & colour grading',
      'Promotional Films & bespoke Visual Storytelling for audiences and brands',
    ],
    metrics: [
      { label: 'Leadership', value: 'S. Vijay Krishnan, Producer' },
      { label: 'Core Disciplines', value: '6 Production Services' },
      { label: 'Motto', value: 'Creating Magic on Screen' },
    ],
    contact: {
      email: 'vksfilm@mailproduction.com',
      phone: '+91 90876 15708',
      location: 'Chennai, Tamil Nadu, India',
    },
  },
  {
    id: 'vktime',
    image: '/brand-images/vktime.jpg',
    index: '09',
    domain: 'vktime.in',
    url: 'https://vktime.in/',
    name: 'VK TIME',
    legalName: 'VK TIME Horology S.A.',
    tagline: 'Time, Perfected.',
    category: 'luxury-lifestyle',
    categoryLabel: 'Luxury International Wristwatches',
    statusBadge: 'Horology Maison',
    accent: '#2563EB',
    summary:
      'International luxury wristwatch brand crafting mechanical, automatic, manual-wind skeleton, chronograph, and minimalist timepieces engineered with surgical steel, titanium, and sapphire crystal.',
    explanation: [
      'Created as a counterpoint to disposable electronics, VK TIME curates 19 wristwatch models across five collections—The Classic, The Automatic, The Minimal, The Chronograph, and The Signature Collection—spanning men’s, women’s, unisex, and numbered limited editions priced from ₹18,900 to ₹89,000.',
      'Timepieces feature movements including the high-beat Calibre VK-801 automatic (28,800 vph, 42-hour reserve, -4/+6 s/day), the 300-piece hand-chamfered Calibre VK-900 manual skeleton, Calibre VK64 Meca-Quartz chronographs, Calibre VK-805 moonphase, SW200-1, and Swiss Ronda/ETA quartz. Cases use 316L/904L steel or Grade 5 titanium with Mohs-9 anti-reflective sapphire, thermally blued hands, Tuscan calfskin straps, a 7-question Watch Finder Quiz, interactive Wrist Sizing Guide, insured worldwide shipping, and a 5-year warranty.',
    ],
    offerings: [
      '19 luxury wristwatches across 5 collections (₹18,900–₹89,000)',
      'Automatic, 300-piece Skeleton Manual-Wind, Moonphase, GMT & 300m Diver models',
      '316L/904L Steel & Grade 5 Titanium with Mohs-9 double-domed AR Sapphire',
      'Interactive Watch Finder Quiz, Wrist Sizing visualizer & Horological Journal',
      'Complimentary insured worldwide transit & 5-Year Master Horology Warranty',
    ],
    metrics: [
      { label: 'Catalog Size', value: '19 Watches · 5 Collections' },
      { label: 'Price Spectrum', value: '₹18,900 – ₹89,000' },
      { label: 'Warranty', value: '5-Year International' },
    ],
    contact: {
      email: 'concierge@vktime.com',
      phone: '+91 90876 15708',
      location: 'Geneva · Zurich · Mumbai · London',
    },
  },
  {
    id: 'vkvacations',
    image: '/brand-images/vkvacations.jpg',
    index: '10',
    domain: 'vkvacations.in',
    url: 'https://www.vkvacations.in/',
    name: 'VK Vacations',
    legalName: 'VK Vacations Private Limited',
    tagline: 'Explore More. Experience Beyond.',
    category: 'luxury-lifestyle',
    categoryLabel: 'Luxury Travel & Temple Circuits',
    statusBadge: 'Chennai HQ · Govt. Regd.',
    accent: '#EA580C',
    summary:
      'Chennai-headquartered, government-registered luxury travel agency crafting domestic India holidays, international tours, honeymoon sanctuaries, and sacred South Indian temple pilgrimages.',
    explanation: [
      'Operating from Cathedral Road (Opposite Semmozhi Poonga), T. Nagar, Chennai, VK Vacations curates customized private itineraries and fixed group departures across 65+ global and domestic destinations. Its catalog spans 10 flagship holiday packages—including Kashmir houseboats, Kerala backwaters, Royal Rajasthan, Andaman, Ooty & Kodaikanal, Dubai, Bali pool villas, Maldives overwater bungalows, Swiss Alps & Paris, and Singapore—backed by visa support and 24/7 on-tour assistance.',
      'Distinctively, VK Vacations also runs four specialized South Indian temple circuits (Arupadai Veedu’s 6 Murugan abodes, Pancha Bhoota Stalam, 9 Kumbakonam Navagraha temples, and Rameshwaram–Madurai–Kanyakumari) complete with VIP Special Darshan passes and pure vegetarian South Indian Satvik meals, alongside corporate MICE, educational tours, and a Groq-powered VK AI Travel Concierge.',
    ],
    offerings: [
      '10 Signature Domestic & International Holidays across 65+ destinations',
      '4 Sacred South Indian Temple Circuits with VIP Darshan & Satvik dining',
      'Romantic Maldives Overwater Villa & Bali Pool Villa Honeymoon Packages',
      'Fixed Group Departures, Corporate MICE & Student Educational Tours',
      'eVisa / Schengen processing support, 24/7 tour hotline & AI Travel Concierge',
    ],
    metrics: [
      { label: 'Destinations', value: '65+ India & Global' },
      { label: 'Flagship Circuits', value: '10 Holidays · 4 Temple Tours' },
      { label: 'Headquarters', value: 'Cathedral Rd, Chennai' },
    ],
    contact: {
      email: 'travel@vkvacations.in',
      secondaryEmail: 'support@vkvacations.in',
      phone: '+91 90876 15708',
      location: 'Opposite Semmozhi Poonga, Cathedral Road, T. Nagar, Chennai 600086',
    },
  },
  {
    id: 'youpeak',
    image: '/brand-images/youpeak.jpg',
    index: '11',
    domain: 'youpeak.in',
    url: 'https://www.youpeak.in/',
    name: 'YouPeak',
    legalName: 'YouPeak',
    tagline: 'Watch videos and Bites, follow creators, and earn rewards.',
    category: 'tech-digital',
    categoryLabel: 'Video Streaming & Creator Platform',
    statusBadge: 'Live Web App',
    accent: '#0D9488',
    summary:
      'Interactive Flutter-powered video streaming, short-form “Bites”, and creator-monetization web application rewarding eligible viewer engagement with coins while empowering channels to grow.',
    explanation: [
      'Built as an installable multi-language Progressive Web App supporting adaptive HLS streaming across 15+ languages (including English, Tamil, Hindi, Telugu, and international locales), YouPeak blends long-form video channels with vertical short-form “Bites”. Viewers can earn Reward Coins (100 coins = ₹1 conversion baseline; ₹100 first payout threshold and ₹500 subsequent withdrawals) through full non-skipped watches, likes, comments, 2-hour watch milestones, gift card redemption, and referrals.',
      'For creators, the platform supports video uploads up to 2 GB, Bites creation, paid premium video unlocks and channel subscriptions, fan-driven Peak Boost coin support, and Home-feed Video Promotions using distinct non-withdrawable Ad/Top-Up credits (730-day validity). Optional Starter and Creator VIP Passes unlock expanded daily caps alongside anti-VPN/proxy checks, single-device enforcement, and IT Rules 2021 grievance reporting.',
    ],
    offerings: [
      'Adaptive HLS Video Streaming & vertical short-form “Bites” feeds',
      'Viewer Reward Coins (100 coins = ₹1) for full views, likes, comments & milestones',
      'Creator Studio: 2 GB uploads, premium unlockable videos & channel subscriptions',
      'Peak Boost fan coin support & paid Home-feed Video Promotion campaigns',
      'Starter & Creator VIP Passes, YouPeak Premium & 15+ interface languages',
    ],
    metrics: [
      { label: 'App Architecture', value: 'Flutter PWA · HLS Video' },
      { label: 'Coin Baseline', value: '100 Coins = ₹1 INR' },
      { label: 'Min Withdrawals', value: '₹100 First · ₹500 Next' },
    ],
    transparencyNote:
      'Platform enforces anti-VPN, single-account-per-device, and mobile-app vs web earning controls; reward caps and ad credits follow active in-app policy rules.',
    contact: {
      location: 'Web App Portal · youpeak.in',
    },
  },
  {
    id: 'youpeaktech',
    image: '/brand-images/youpeaktech.jpg',
    index: '12',
    domain: 'youpeaktech.com',
    url: 'https://www.youpeaktech.com/',
    name: 'Youpeak Tech',
    legalName: 'YOUPEAK TECHNOLOGIES PRIVATE LIMITED',
    tagline: 'Technology That Helps Your Business Grow.',
    category: 'tech-digital',
    categoryLabel: 'Software, Web & AI Solutions',
    statusBadge: 'CEO: S Vijay Krishnan',
    leadershipNote: 'CEO: S Vijay Krishnan (since 2023)',
    accent: '#AD761E',
    summary:
      'Bangalore-headquartered software, web, mobile app, e-commerce, and AI automation company led by Chief Executive Officer S Vijay Krishnan since 2023.',
    explanation: [
      'Operating as an incorporated Indian technology enterprise (YOUPEAK TECHNOLOGIES PRIVATE LIMITED, CIN: U63120KA2026PTC228028) from Oxford Towers on HAL Old Airport Road, Bangalore, Youpeak Tech designs and builds practical digital products across nine disciplines: Web Development, Custom Software & CRM Systems, Mobile App Development (Android, iOS, Cross-Platform), UI/UX Design, E-Commerce Solutions, AI & Workflow Automation, Cloud Infrastructure, Digital Branding, and API Integrations.',
      'Guided by a structured four-step workflow—Understand, Plan & Design, Develop, and Launch—the company’s projects include YouPeak, SI Coin, VK Vacations, VKS Film Production and VK GOLD.',
    ],
    offerings: [
      'Custom Web Applications, Business Websites & E-Commerce Stores',
      'Android, iOS & Cross-Platform Mobile App Engineering',
      'Bespoke Business Software, CRM & Workflow Management Platforms',
      'AI Assistants, Workflow Automation, Cloud Hosting & API Integrations',
      'UI/UX Design & Digital Brand Identity with ongoing post-launch support',
    ],
    metrics: [
      { label: 'Leadership', value: 'S Vijay Krishnan (CEO)' },
      { label: 'Projects', value: 'VK Group Websites & Apps' },
      { label: 'CIN', value: 'U63120KA2026PTC228028' },
    ],
    contact: {
      email: 'info@youpeaktech.com',
      phone: '+91 93849 57775',
      location: 'Unit 101, Oxford Towers, HAL II Stage, Bangalore 560008, Karnataka',
    },
  },
];

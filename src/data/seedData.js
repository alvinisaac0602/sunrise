export const formatUGX = (amount) =>
  'UGX ' + Math.round(Number(amount) || 0).toLocaleString('en-UG')

export const formatNumber = (amount) =>
  Math.round(Number(amount) || 0).toLocaleString('en-UG')

export const formatCompactUGX = (amount) => {
  const n = Number(amount) || 0
  if (Math.abs(n) >= 1_000_000) {
    return 'UGX ' + (n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1) + 'M'
  }
  if (Math.abs(n) >= 1_000) {
    return 'UGX ' + (n / 1_000).toFixed(0) + 'K'
  }
  return formatUGX(n)
}

export const todayISO = () => new Date().toISOString().slice(0, 10)

export const formatDate = (isoOrDate) => {
  if (!isoOrDate) return ''
  const d = new Date(isoOrDate)
  if (Number.isNaN(d.getTime())) return String(isoOrDate)
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export const formatTime = (isoOrDate) => {
  if (!isoOrDate) return ''
  const d = new Date(isoOrDate)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export const CATEGORIES = ['All', 'Buy', 'Rent', 'Land', 'Commercial']

export const PROPERTY_STATUSES = ['Active', 'Sold Out', 'Draft']

export const PAYMENT_METHODS = [
  { id: 'MTN', label: 'MTN MoMo', logo: '/payment-mtn.svg', hint: 'Instant mobile money' },
  { id: 'Airtel', label: 'Airtel Money', logo: '/payment-airtel.svg', hint: 'Instant mobile money' },
  { id: 'Visa', label: 'Visa / Card', logo: '/payment-visa.svg', hint: 'Debit or credit card' },
]

export const PROPERTY_IMAGE_OPTIONS = [
  { value: '/properties/muyenga-villa.jpg', label: 'Muyenga Villa' },
  { value: '/properties/ntinda-apartments.jpg', label: 'Ntinda Apartments' },
  { value: '/properties/entebbe-plots.jpg', label: 'Entebbe Road Plot' },
  { value: '/properties/kampala-shops.jpg', label: 'Kampala Retail Plaza' },
  { value: '/properties/kololo-studios.jpg', label: 'Kololo Studio Interior' },
  { value: '/properties/naguru-homes.jpg', label: 'Naguru Townhouses' },
]

export const SEED_PROPERTIES = [
  {
    id: 'prop-1',
    title: 'Muyenga Family Villa',
    location: 'Muyenga Hill, Kampala',
    type: 'Buy',
    price: 5000000,
    oldPrice: 6000000,
    cycle: 90,
    daily: 40000,
    beds: 3,
    baths: 3,
    areaSqm: 280,
    tenure: 'Private Mailo',
    status: 'Active',
    featured: true,
    image: '/properties/muyenga-villa.jpg',
    description:
      'Gated 3-bedroom residence overlooking the southern ridge of Muyenga. Managed as a long-stay family lease unit with quarterly maintenance reserves included.',
    highlights: [
      'Clean Private Mailo title verified by counsel',
      'Solar water heating and standby borehole',
      'Paved compound with covered parking for 3 cars',
      'Managed tenant placement and inspection logs',
    ],
  },
  {
    id: 'prop-2',
    title: 'Ntinda Apartments',
    location: 'Ntinda-Kisaasi Road, Kampala',
    type: 'Rent',
    price: 2000000,
    oldPrice: 2500000,
    cycle: 60,
    daily: 20000,
    beds: 2,
    baths: 2,
    areaSqm: 118,
    tenure: 'Freehold',
    status: 'Active',
    featured: true,
    image: '/properties/ntinda-apartments.jpg',
    description:
      'Four-story residential block in a high-occupancy commuter corridor near Ntinda trading centre. Units are leased to working professionals on 12-month contracts.',
    highlights: [
      '94% historical occupancy across 16 apartments',
      'Individual Yaka and NWSC metering per unit',
      '24-hour guarded entrance and CCTV perimeter',
      'Walking distance to shops and transit routes',
    ],
  },
  {
    id: 'prop-3',
    title: 'Entebbe Road Plots',
    location: 'Garuga Turnoff, Wakiso',
    type: 'Land',
    price: 1000000,
    oldPrice: 1200000,
    cycle: 120,
    daily: 7000,
    beds: 0,
    baths: 0,
    areaSqm: 465,
    tenure: 'Private Mailo',
    status: 'Active',
    featured: false,
    image: '/properties/entebbe-plots.jpg',
    description:
      'Subdivided 50 x 100 ft titled residential plots situated off Entebbe Road with graded marram access, utility poles nearby, and clear boundary beacons.',
    highlights: [
      'Individual mother-title subdivision complete',
      'Graded 9-meter estate access road',
      'Electricity and piped water within 250 meters',
      'High-demand residential growth corridor',
    ],
  },
  {
    id: 'prop-4',
    title: 'Kampala Road Shops',
    location: 'Central Division, Kampala',
    type: 'Commercial',
    price: 4000000,
    oldPrice: 5000000,
    cycle: 60,
    daily: 40000,
    beds: 0,
    baths: 1,
    areaSqm: 92,
    tenure: 'Leasehold',
    status: 'Active',
    featured: true,
    image: '/properties/kampala-shops.jpg',
    description:
      'Ground-floor retail arcade units facing steady pedestrian footfall. Leased to established pharmacy, telecom, and financial services tenants.',
    highlights: [
      'High street-level visibility and signage frontage',
      'Pre-leased commercial units with deposit cover',
      'Three-phase power and backup generator line',
      'Dedicated delivery bay behind the arcade',
    ],
  },
  {
    id: 'prop-5',
    title: 'Kololo Studios',
    location: 'Upper Kololo Terrace, Kampala',
    type: 'Rent',
    price: 800000,
    oldPrice: 1000000,
    cycle: 45,
    daily: 9000,
    beds: 1,
    baths: 1,
    areaSqm: 52,
    tenure: 'Freehold',
    status: 'Active',
    featured: false,
    image: '/properties/kololo-studios.jpg',
    description:
      'Furnished executive studio suites tailored to visiting consultants, NGO staff, and short-term corporate stays in central Kololo.',
    highlights: [
      'Turnkey furnished interiors with fiber internet',
      'Close to diplomatic missions and business hubs',
      'Bi-weekly housekeeping and concierge desk',
      'Accessible entry ticket for first-time investors',
    ],
  },
  {
    id: 'prop-6',
    title: 'Naguru Executive Homes',
    location: 'Naguru Hill, Kampala',
    type: 'Buy',
    price: 8000000,
    oldPrice: 9500000,
    cycle: 120,
    daily: 60000,
    beds: 4,
    baths: 4,
    areaSqm: 340,
    tenure: 'Freehold',
    status: 'Active',
    featured: true,
    image: '/properties/naguru-homes.jpg',
    description:
      'Contemporary gated townhouse terrace on Naguru Hill built for expatriate and senior executive leases with private gardens and wide terrace glazing.',
    highlights: [
      'Freehold land tenure with approved building plans',
      'En-suite bedrooms plus dedicated home study',
      'Electric fence, gatehouse, and solar backup',
      'Strong resale liquidity in prime hill postcode',
    ],
  },
]

export const SEED_USERS = [
  {
    id: 'u-admin',
    name: 'Grace Namono',
    phone: '0700000000',
    password: 'admin123',
    role: 'admin',
    status: 'active',
    balance: 15000000,
    inviteCode: 'SR00001',
    invitedBy: null,
    joinedAt: '2026-09-12',
  },
  {
    id: 'u-demo',
    name: 'David Kato',
    phone: '0701234567',
    password: 'demo1234',
    role: 'member',
    status: 'active',
    balance: 6500000,
    inviteCode: 'SR12345',
    invitedBy: null,
    joinedAt: '2026-10-04',
  },
  {
    id: 'u-sarah',
    name: 'Sarah Nambi',
    phone: '0772448811',
    password: 'password1',
    role: 'member',
    status: 'active',
    balance: 2400000,
    inviteCode: 'SR44881',
    invitedBy: 'SR12345',
    joinedAt: '2026-11-11',
  },
  {
    id: 'u-samuel',
    name: 'Samuel Okello',
    phone: '0753901122',
    password: 'password1',
    role: 'member',
    status: 'active',
    balance: 950000,
    inviteCode: 'SR90112',
    invitedBy: 'SR12345',
    joinedAt: '2026-12-01',
  },
]

export const SEED_ORDERS = [
  {
    id: 'ord-1001',
    userId: 'u-demo',
    propertyId: 'prop-2',
    propertyTitle: 'Ntinda Apartments',
    propertyLocation: 'Ntinda-Kisaasi Road, Kampala',
    propertyImage: '/properties/ntinda-apartments.jpg',
    units: 1,
    unitPrice: 2000000,
    totalCost: 2000000,
    cycle: 60,
    daily: 20000,
    daysElapsed: 12,
    claimedAmount: 240000,
    status: 'Active',
    createdAt: '2026-12-18',
  },
  {
    id: 'ord-1002',
    userId: 'u-sarah',
    propertyId: 'prop-5',
    propertyTitle: 'Kololo Studios',
    propertyLocation: 'Upper Kololo Terrace, Kampala',
    propertyImage: '/properties/kololo-studios.jpg',
    units: 2,
    unitPrice: 800000,
    totalCost: 1600000,
    cycle: 45,
    daily: 9000,
    daysElapsed: 18,
    claimedAmount: 324000,
    status: 'Active',
    createdAt: '2026-12-10',
  },
  {
    id: 'ord-1003',
    userId: 'u-samuel',
    propertyId: 'prop-3',
    propertyTitle: 'Entebbe Road Plots',
    propertyLocation: 'Garuga Turnoff, Wakiso',
    propertyImage: '/properties/entebbe-plots.jpg',
    units: 1,
    unitPrice: 1000000,
    totalCost: 1000000,
    cycle: 120,
    daily: 7000,
    daysElapsed: 120,
    claimedAmount: 840000,
    status: 'Completed',
    createdAt: '2026-08-22',
  },
]

export const SEED_TRANSACTIONS = [
  {
    id: 'tx-5001',
    userId: 'u-demo',
    kind: 'Deposit',
    amount: 8500000,
    method: 'MTN',
    reference: 'MTN-884210',
    status: 'Completed',
    createdAt: '2026-12-17',
    note: 'Wallet funding via MTN MoMo',
  },
  {
    id: 'tx-5002',
    userId: 'u-demo',
    kind: 'Invest',
    amount: 2000000,
    method: 'Wallet',
    reference: 'ord-1001',
    status: 'Completed',
    createdAt: '2026-12-18',
    note: '1 unit — Ntinda Apartments',
  },
  {
    id: 'tx-5003',
    userId: 'u-demo',
    kind: 'Referral',
    amount: 80000,
    method: 'System',
    reference: 'SR44881',
    status: 'Completed',
    createdAt: '2026-12-10',
    note: '5% referral commission — Sarah Nambi',
  },
  {
    id: 'tx-5004',
    userId: 'u-sarah',
    kind: 'Deposit',
    amount: 4500000,
    method: 'Airtel',
    reference: 'AIR-552104',
    status: 'Completed',
    createdAt: '2026-12-09',
    note: 'Wallet funding via Airtel Money',
  },
  {
    id: 'tx-5005',
    userId: 'u-sarah',
    kind: 'Withdraw',
    amount: 500000,
    method: 'MTN',
    reference: '0772448811',
    status: 'Pending',
    createdAt: '2026-12-29',
    note: 'Withdrawal request awaiting admin approval',
  },
]

export const SEED_MESSAGES = [
  {
    id: 'msg-1',
    userId: 'u-demo',
    sender: 'admin',
    text: 'Welcome to Sun River. Our Kampala investor desk is available if you have questions about titles, deposits, or active holdings.',
    createdAt: '2026-12-18T09:15:00.000Z',
    readByAdmin: true,
  },
  {
    id: 'msg-2',
    userId: 'u-sarah',
    sender: 'user',
    text: 'Hello, I submitted a UGX 500,000 MTN withdrawal request yesterday. Could you confirm when it will clear?',
    createdAt: '2026-12-29T14:22:00.000Z',
    readByAdmin: false,
  },
]

export const SEED_FEEDBACK = [
  {
    id: 'fb-1',
    userId: 'u-demo',
    category: 'Platform',
    message: 'The property detail sheets with tenure type and area in sqm make comparing Kampala listings much clearer.',
    status: 'Open',
    createdAt: '2026-12-26',
  },
]

export const SEED_FAQS = [
  {
    q: 'How do I invest in a property listing?',
    a: 'Fund your wallet using MTN MoMo, Airtel Money, or card. Open any active listing, choose the number of units, and click Confirm Investment. The amount is deducted immediately and tracked in Orders.',
  },
  {
    q: 'How are payout schedules tracked?',
    a: 'Each listing displays its cycle length in days and illustrative daily rate. Active holdings appear in the Orders tab where you can record daily income claims into your wallet balance.',
  },
  {
    q: 'How long do withdrawals take?',
    a: 'Withdrawal requests are reviewed by the finance team. Depending on platform settings, requests may process immediately or enter Pending review until approved by an administrator.',
  },
  {
    q: 'How does the referral programme work?',
    a: 'Share your invite link from the Team tab. When a new member signs up with your code and invests in a property, you automatically receive the configured referral commission percentage.',
  },
  {
    q: 'Are property titles verified before listing?',
    a: 'Each listing specifies its land tenure (Private Mailo, Freehold, or Leasehold) and location. Title summaries and inspection documentation are handled through our Kampala office.',
  },
  {
    q: 'Is this platform currently live with real money?',
    a: 'No. This build runs entirely in your browser using local demo data so you can explore investor workflows, wallet actions, and the full admin console without moving real funds.',
  },
]

export const SEED_SETTINGS = {
  siteName: 'Sun River',
  tagline: 'Kampala Real Estate & Income Portfolios',
  heroTitle: 'Invest in vetted Kampala real estate',
  heroSubtitle:
    'Participate in residential, land, and commercial property portfolios with transparent terms and tracked payout schedules.',
  announcement: '',
  referralRate: 5,
  minDeposit: 100000,
  minWithdraw: 50000,
  autoApproveDeposits: true,
  autoApproveWithdrawals: false,
  contactEmail: 'support@sunriver.ug',
  contactPhone: '+256 392 174 820',
  officeAddress: 'Plot 14, Clement Hill Road, Nakasero, Kampala',
  aboutText:
    'Sun River structures residential, land, and commercial real-estate opportunities across Greater Kampala. We focus on clear unit pricing, verified title summaries, and straightforward reporting for individual and family investors.',
}

export const buildSeedState = () => ({
  properties: SEED_PROPERTIES.map((p) => ({ ...p, highlights: [...p.highlights] })),
  users: SEED_USERS.map((u) => ({ ...u })),
  orders: SEED_ORDERS.map((o) => ({ ...o })),
  transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
  messages: SEED_MESSAGES.map((m) => ({ ...m })),
  feedback: SEED_FEEDBACK.map((f) => ({ ...f })),
  faqs: SEED_FAQS.map((f) => ({ ...f })),
  settings: { ...SEED_SETTINGS },
})

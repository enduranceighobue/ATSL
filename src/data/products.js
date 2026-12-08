import {
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarCheck,
  CreditCard,
  Phone,
  RefreshCw,
  UserPlus,
  Wallet,
} from "lucide-react";
import innvistaLogo from "../assets/innvista-logo.png";
import ploginnLogo from "../assets/ploginn-logo.png";
import stafpayLogo from "../assets/stafpay.jpeg";

const innvistaScreen1 = "/innvista/front-office.jpeg";
const innvistaScreen2 = "/innvista/rooms.jpeg";
const innvistaScreen3 = "/innvista/payments.jpeg";
const innvistaScreen4 = "/innvista/outlet.jpeg";
const ploginnDashboard = "/ploginn/dashboard.png";
const ploginnOrganizations = "/ploginn/organizations.png";
const ploginnBilling = "/ploginn/billing.png";
const ploginnProperties = "/ploginn/properties.png";
const stafpayOverview = "/stafpay/overview.png";
const stafpayAttention = "/stafpay/needs-attention.png";
const stafpaySites = "/stafpay/sites.png";
const stafpayCases = "/stafpay/hr-cases.png";

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@atslng";

/** Stand-in from the ATSL channel until each product has its own video. */
export const PLACEHOLDER_YOUTUBE_ID = "iKC-tP2pbTo";

const paymentsHighlight = {
  icon: CreditCard,
  title: "Payments that stay in sync",
  text: "Multi-currency NGN/USD billing, folio sync, Paystack, Flutterwave, NIBSS, and POS sync.",
};

export const products = [
  {
    slug: "innvista",
    name: "The InnVista",
    displayName: "The InnVista",
    tagline: "Hospitality Management",
    href: "/innvista",
    family: "hospitality",
    logo: innvistaLogo,
    logoBg: "bg-white",
    summary:
      "A cloud-ready hospitality platform for the full guest stay. Bookings, rooms, point of sale, and leak alerts run together, from the first reservation through checkout.",
    highlights: [
      {
        icon: CalendarCheck,
        title: "Booking engine",
        text: "Take reservations on your website and keep them tied to the front office.",
      },
      {
        icon: BedDouble,
        title: "Room management",
        text: "See occupancy, arrivals, and room status without a second system.",
      },
    ],
    gallery: [
      {
        src: innvistaScreen1,
        width: 2199,
        height: 1279,
        alt: "The InnVista front office dashboard with today's bookings, check-ins, checkouts, and pending payments",
        title: "Front office",
        text: "The day starts on one screen. Bookings, check-ins, checkouts, and payments waiting to clear sit next to occupied rooms and confirmed arrivals.",
      },
      {
        src: innvistaScreen2,
        width: 2216,
        height: 1289,
        alt: "The InnVista room board showing available, occupied, and reserved rooms",
        title: "Rooms",
        text: "Every room is on one board. Filter by status, category, or location, and see which rooms are free, occupied, or already reserved.",
      },
      {
        src: innvistaScreen3,
        width: 2193,
        height: 1295,
        alt: "The InnVista payments screen with period totals, VAT, and a list of collected bookings",
        title: "Payments",
        text: "Collections for today, the week, the month, and the year, with VAT beside each booking payment and the property it came from.",
      },
      {
        src: innvistaScreen4,
        width: 2199,
        height: 1303,
        alt: "The InnVista outlet dashboard with revenue, orders, low stock, and shortcuts into the point of sale",
        title: "Outlet",
        text: "The outlet desk shows the day's revenue, open orders, and low stock, then opens the kitchen, the bar, or the point of sale.",
      },
    ],
    video: {
      youtubeId: PLACEHOLDER_YOUTUBE_ID,
      src: "",
      poster: innvistaScreen1,
      fit: "cover",
    },
    faqs: [
      {
        question: "What is The InnVista?",
        answer:
          "The InnVista is ATSL’s hospitality management product. It covers the booking engine, room management, point of sale, and leak alerts in one platform.",
      },
      {
        question: "How do guests book?",
        answer:
          "The booking engine connects website reservations to the property, so rooms and the front office stay on the same record.",
      },
      {
        question: "Which payments can a property take?",
        answer:
          "The hospitality suite bills in NGN and USD, syncs folios, and connects Paystack, Flutterwave, NIBSS, and POS.",
      },
      {
        question: "What do leak alerts do?",
        answer:
          "Leak alerts surface unusual consumption so the team can respond before it turns into a loss.",
      },
    ],
  },
  {
    slug: "ploginn",
    name: "PlogInn",
    displayName: "PlogInn",
    tagline: "Channel Manager",
    href: "/ploginn",
    family: "hospitality",
    logo: ploginnLogo,
    logoBg: "bg-white",
    summary:
      "Hospitality, orchestrated. PlogInn is the channel manager that keeps OTA rates and room inventory aligned from one screen, alongside The InnVista.",
    highlights: [
      {
        icon: RefreshCw,
        title: "OTA rate sync",
        text: "Push rate changes to your online travel agencies from one screen.",
      },
      {
        icon: BedDouble,
        title: "Inventory sync",
        text: "Room availability updates with the rate, so channels do not oversell.",
      },
      {
        icon: Wallet,
        title: "NGN and USD billing",
        text: "Multi-currency billing stays with the folio, in naira or dollars.",
      },
      paymentsHighlight,
    ],
    gallery: [
      {
        src: ploginnDashboard,
        width: 1920,
        height: 763,
        alt: "PlogInn dashboard with organizations, properties, failed syncs, and monthly revenue",
        title: "Dashboard",
        text: "Organizations, properties, failed syncs, and monthly revenue sit together, with recent inventory updates beside the usual tasks.",
      },
      {
        src: ploginnOrganizations,
        width: 1920,
        height: 804,
        alt: "PlogInn organizations list with hotel groups, property counts, owners, and verification status",
        title: "Organizations",
        text: "Every hotel group is on one list, with its properties, owner, and whether the account is verified.",
      },
      {
        src: ploginnBilling,
        width: 1920,
        height: 817,
        alt: "PlogInn billing screen with monthly revenue, annual run rate, paying organizations, and plan breakdown",
        title: "Billing",
        text: "Monthly revenue and the annual run rate sit next to paying organizations and the plan each one is on.",
      },
      {
        src: ploginnProperties,
        width: 1920,
        height: 1020,
        alt: "PlogInn property registry showing a hotel, its organization, timezone, and active status",
        title: "Properties",
        text: "Each property is listed with its organization, timezone, and status, ready to open for an audit.",
      },
    ],
    video: {
      youtubeId: PLACEHOLDER_YOUTUBE_ID,
      src: "",
      poster: ploginnDashboard,
      fit: "contain",
    },
    faqs: [
      {
        question: "What does PlogInn do?",
        answer:
          "PlogInn is the channel manager in the hospitality suite. It syncs OTA rates and inventory from one screen.",
      },
      {
        question: "Do I update each OTA separately?",
        answer:
          "No. Rate and inventory changes are made once, then sent out from that screen.",
      },
      {
        question: "How does PlogInn work with The InnVista?",
        answer:
          "PlogInn sits beside The InnVista. Channel rates and inventory stay lined up with folios, rooms, and payments.",
      },
      {
        question: "Which payment connections are included?",
        answer:
          "Multi-currency NGN/USD billing, folio sync, Paystack, Flutterwave, NIBSS, and POS sync.",
      },
    ],
  },
  {
    slug: "stafpay",
    name: "StafPay",
    displayName: "StafPay",
    tagline: "People, Payroll, Performance Simplified",
    href: "/stafpay",
    family: "people",
    logo: stafpayLogo,
    logoBg: "bg-white",
    summary:
      "Recruitment, onboarding, and pay on one system. Built for outsourcing firms and standard companies that need people operations without a stack of separate tools.",
    highlights: [
      {
        icon: UserPlus,
        title: "Recruitment, onboarding, and pay",
        text: "Hiring, onboarding, and payroll stay connected instead of living in separate tools.",
      },
      {
        icon: BadgeCheck,
        title: "Automated state PAYE",
        text: "State PAYE compliance runs with payroll, so filings are not a manual chase.",
      },
      {
        icon: Phone,
        title: "Smartphone or analog clock-in",
        text: "Staff clock in on a smartphone or an analog phone.",
      },
      {
        icon: Building2,
        title: "Outsourcing firms and companies",
        text: "Designed for outsourcing firms and for standard companies with their own teams.",
      },
    ],
    gallery: [
      {
        src: stafpayOverview,
        width: 949,
        height: 452,
        alt: "StafPay HR overview with active staff, joiners and leavers, leave, HR cases, and people who cannot be paid",
        title: "Overview",
        text: "Active staff, joiners and leavers, leave waiting, open HR cases, and people who cannot be paid sit on one screen.",
      },
      {
        src: stafpayAttention,
        width: 949,
        height: 452,
        alt: "StafPay needs-attention list with sites short of staff, overdue complaints, expiring documents, ending terms, and probations due",
        title: "Needs attention",
        text: "Sites short of staff, overdue complaints, expiring documents, ending terms, and probations due for review are ordered worst first.",
      },
      {
        src: stafpaySites,
        width: 949,
        height: 452,
        alt: "StafPay sites below full manning, with required posts, filled posts, and the shortfall",
        title: "Sites",
        text: "Sites below full manning list what each site needs, what is filled, and how many posts are still short.",
      },
      {
        src: stafpayCases,
        width: 949,
        height: 452,
        alt: "StafPay HR overview showing open cases and anything past its date beside the rest of the people picture",
        title: "HR cases",
        text: "Open HR cases and anything past its date stay beside the rest of the people picture, ready to open.",
      },
    ],
    video: {
      youtubeId: PLACEHOLDER_YOUTUBE_ID,
      src: "",
      poster: stafpayOverview,
      fit: "contain",
    },
    faqs: [
      {
        question: "Who is StafPay for?",
        answer:
          "Outsourcing firms and standard companies that need people, payroll, and performance in one place.",
      },
      {
        question: "Are recruitment and payroll connected?",
        answer:
          "Yes. Recruitment, onboarding, and pay stay on the same flow, so hiring and payroll are not separate processes.",
      },
      {
        question: "Does StafPay handle PAYE?",
        answer: "State PAYE compliance is automated with payroll.",
      },
      {
        question: "How do staff clock in?",
        answer: "On a smartphone or an analog phone.",
      },
    ],
  },
];

export const hospitalitySuite = [
  {
    name: "The InnVista",
    text: "Booking engine, room management, POS, and leak alerts.",
  },
  {
    name: "PlogInn",
    text: "OTA rate and inventory sync from one screen.",
  },
  {
    name: "Payments",
    text: "Multi-currency NGN/USD billing, folio sync, Paystack, Flutterwave, NIBSS, and POS sync.",
  },
];

export function getProduct(slug) {
  return products.find((product) => product.slug === slug);
}

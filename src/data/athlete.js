import { MEDIA } from "./media";

export const ATHLETE = {
  brand: "RAMSUJIN",
  firstName: "RAM",
  secondName: "SUJIN",
  handle: "@ramsujin",
  handleUrl: "https://instagram.com/ramsujin",
  coachingHandle: "@team_ramsujin",
  coachingUrl: "https://instagram.com/team_ramsujin",
  location: "Coimbatore, Tamil Nadu",
  metaLocation: "COIMBATORE · INDIA",
  arc: "2017 — 2026",
  hook: "Breaking the myth that heavy bodybuilders can't be flexible — proving peak bodybuilding mass and championship yoga mobility coexist in one body.",
  credentials: [
    "NASM-Certified Personal Trainer",
    "Yoga Trainer",
    "Contest Prep Coach",
    "Nutritional Specialist",
    "Injury Rehab Specialist",
  ],
};

export const NAV_LINKS = [
  { to: "/", label: "HOME", end: true },
  { to: "/journey", label: "JOURNEY" },
  { to: "/myth", label: "THE MYTH" },
  { to: "/training", label: "TRAINING" },
  { to: "/honors", label: "HONORS" },
  { to: "/gallery", label: "GALLERY" },
  { to: "/about", label: "ABOUT" },
];

export const CHAPTERS = [
  {
    index: "01",
    to: "/journey",
    title: "JOURNEY",
    subtitle: "2017–2026 decade contact sheet spanning three distinct eras.",
    meta: "2017–2026",
    image: MEDIA.wff2024,
  },
  {
    index: "02",
    to: "/myth",
    title: "THE MYTH",
    subtitle: "Too big to bend — dismantled via pinned circular reveal.",
    meta: "IRON × FLOW",
    image: MEDIA.mythForeground,
  },
  {
    index: "03",
    to: "/training",
    title: "TRAINING",
    subtitle: "Three progression blocks uniting hypertrophy and yoga.",
    meta: "03 PHASES",
    image: MEDIA.southIndia2024,
  },
  {
    index: "04",
    to: "/honors",
    title: "HONORS",
    subtitle: "Editorial championship ledger across bodybuilding and yoga.",
    meta: "06 TITLES",
    image: MEDIA.tamilNadu2024,
  },
  {
    index: "05",
    to: "/gallery",
    title: "GALLERY",
    subtitle: "Monochrome archive of physique, stage, and asana studies.",
    meta: "09 PLATES",
    image: MEDIA.worldYoga2025,
  },
  {
    index: "06",
    to: "/about",
    title: "ABOUT",
    subtitle: "2017 starting point contrasted against 2026 monograph.",
    meta: "PROFILE",
    image: MEDIA.mythBackground,
  },
];

export const ABOUT_SPREAD = {
  pullQuote:
    "Strength builds the silhouette. Mobility proves you own every inch of it.",
  originYear: "2017",
  originTitle: "The Starting Point",
  originBody:
    "Beginning in Coimbatore with raw barbell fundamentals, quiet consistency, and zero shortcuts — laying the physical foundation for a nine-year dual discipline arc.",
  presentYear: "2026",
  presentTitle: "The Living Proof",
  presentBody:
    "Standing across Tamil Nadu and India as both WFF National Overall Champion and World Yoga Championship Gold Medalist — treating mass and flexibility as one craft.",
  footprint: ["COIMBATORE", "TAMIL NADU", "INDIA"],
};

export const HERO_META = {
  topLeft: "WFF OVERALL CHAMPION",
  topRight: "WORLD YOGA GOLD",
  bottomLeft: "COIMBATORE · INDIA",
  divider: "2017  —  2026",
  caption:
    "Nine years breaking the myth that heavy mass cannot bend. One body. Zero compromise.",
  plateLabel: "FIG. 00 — MONOGRAPH",
};

export const MYTH_COPY = {
  index: "02 // THE MYTH",
  ironLines: ["TOO BIG", "TO BEND"],
  ironSub: "THE OLD BELIEF",
  flowWord: "FLEXIBLE",
  flowSub: "THE LIVING PROOF",
  caption:
    "WFF National Overall Champion and World Yoga Championship Gold Medalist — dissolving the line between peak mass and end-range mobility.",
};

/**
 * ============================================================================
 * RAMSUJIN — CENTRALIZED MEDIA & PLACEHOLDER IMAGE URLS
 * ============================================================================
 * Swap every URL below with Ram's real photography in one single place.
 * All placeholders use male athlete / strength / mobility photography.
 */

export const MEDIA = {
  // Hero monochrome male athlete portrait (dark studio backdrop, full head & shoulders)
  // PLACEHOLDER: Swap with Ram's real studio physique portrait
  heroPortrait:
    "https://images.unsplash.com/photo-1765045768265-e3eb8471fce3?auto=format&fit=crop&w=1600&q=85",

  // Home DisciplineStack 01 IRON & 2022 NPC plate (male athlete lifting)
  npc2022:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85",
  // Home DisciplineStack 04 ARCHIVE (male athlete lifting)
  southIndia2024:
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85",
  // Honors & Gallery — Mr. Tamil Nadu plate (male athlete barbell study)
  tamilNadu2024:
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85",
  // Home DisciplineStack 02 STAGE — WFF National Overall plate
  wff2024:
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1400&q=85",
  // Home DisciplineStack 03 FLOW — ISY Yoga Federation Cup gold medal plate
  // PLACEHOLDER: Swap with Ram's real ISY Yoga Federation Cup gold medal photo
  isyYoga2025:
    "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=1400&q=85",
  // Honors & Gallery — World Yoga Championship gold medal plate
  // PLACEHOLDER (male / minimalist monochrome yoga silhouette): Swap with Ram's real World Yoga Championship gold photo
  worldYoga2025:
    "https://images.unsplash.com/photo-1593810450979-79e8584f76b9?auto=format&fit=crop&w=1400&q=85",

  // MythBreak background
  mythBackground:
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1800&q=85",
  // 2026 chapter placeholder
  // PLACEHOLDER (2026 male yoga / mobility): Swap with Ram's real cutout or flexibility pose
  mythForeground:
    "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1000&q=85",
};

export const GALLERY_FILTERS = ["ALL", "PHYSIQUE", "YOGA", "STAGE"];

export const GALLERY_ITEMS = [
  {
    id: "gal-01",
    index: "01",
    category: "PHYSIQUE",
    title: "Conditioning Study",
    caption: "High-contrast studio frame — swap with Ram's real physique shot.",
    location: "Coimbatore, IN",
    year: "2024",
    image: MEDIA.heroPortrait,
  },
  {
    id: "gal-02",
    index: "02",
    category: "YOGA",
    title: "Spinal Articulation",
    caption: "Championship mobility sequence — swap with Ram's real asana plate.",
    location: "India",
    year: "2025",
    image: MEDIA.isyYoga2025,
  },
  {
    id: "gal-03",
    index: "03",
    category: "STAGE",
    title: "Under the Lights",
    caption: "National stage silhouette — swap with WFF / Mr. South India shot.",
    location: "India",
    year: "2024",
    image: MEDIA.wff2024,
  },
  {
    id: "gal-04",
    index: "04",
    category: "PHYSIQUE",
    title: "Iron Mechanics",
    caption: "Heavy hypertrophy session — swap with training monochrome photo.",
    location: "Coimbatore, IN",
    year: "2024",
    image: MEDIA.southIndia2024,
  },
  {
    id: "gal-05",
    index: "05",
    category: "YOGA",
    title: "Stillness & Range",
    caption: "World championship breathwork study — swap with real mat photo.",
    location: "International",
    year: "2025",
    image: MEDIA.worldYoga2025,
  },
  {
    id: "gal-06",
    index: "06",
    category: "STAGE",
    title: "Classic Proportion",
    caption: "Mandatory pose study — swap with Mr. Tamil Nadu stage capture.",
    location: "Tamil Nadu, IN",
    year: "2024",
    image: MEDIA.tamilNadu2024,
  },
  {
    id: "gal-07",
    index: "07",
    category: "YOGA",
    title: "End-Range Control",
    caption: "Active mobility session — swap with Ram's real 2026 studio shot.",
    location: "India",
    year: "2026",
    image: MEDIA.mythForeground,
  },
  {
    id: "gal-08",
    index: "08",
    category: "STAGE",
    title: "The Baseline Year",
    caption: "Early national podium moment — swap with NPC National 2022 photo.",
    location: "India",
    year: "2022",
    image: MEDIA.npc2022,
  },
  {
    id: "gal-09",
    index: "09",
    category: "PHYSIQUE",
    title: "Kinetic Flow Study",
    caption: "Monochrome editorial frame — swap with portrait series capture.",
    location: "India",
    year: "2026",
    image: MEDIA.mythBackground,
  },
];

/**
 * Centralized content & media config for Diam.
 * Images use Unsplash CDN with automatic WebP/AVIF negotiation.
 * To self-host later, save assets to /public/assets/ and replace the URLs.
 */
const img = (id, width = 800, height = 1000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${height}&q=82`;

export const COLLECTIONS = [
  {
    id: "rings",
    number: "01",
    name: "Rings",
    description:
      "Architectural solitaires and flush-set bands engineered for daily permanence.",
    spec: "18K Gold / PT950 · D–F",
    image: img("1605100804763-247f67b3557e"),
    width: 800,
    height: 1000,
  },
  {
    id: "necklaces",
    number: "02",
    name: "Necklaces",
    description:
      "Fine tension-set chains calibrated to catch light from every angle.",
    spec: "18K White Gold · VVS1",
    image: img("1599643478518-a784e5dc4c8f"),
    width: 800,
    height: 1000,
  },
  {
    id: "earrings",
    number: "03",
    name: "Earrings",
    description:
      "Balanced geometric studs and linear drops with zero-weight comfort.",
    spec: "950 Platinum · Ideal Cut",
    image: img("1535632066927-ab7c9ab60908"),
    width: 800,
    height: 1000,
  },
  {
    id: "bracelets",
    number: "04",
    name: "Bracelets",
    description:
      "Articulated tennis lines and rigid cuffs with concealed box clasps.",
    spec: "18K Gold · VS1+",
    image: img("1611591437281-460bfbe1220a"),
    width: 800,
    height: 1000,
  },
  {
    id: "pendants",
    number: "05",
    name: "Pendants",
    description:
      "Minimalist emerald and baguette drops suspended in recycled platinum.",
    spec: "950 Platinum · Step Cut",
    image: img("1515562141207-7a88fb7ce338"),
    width: 800,
    height: 1000,
  },
  {
    id: "bridal",
    number: "06",
    name: "Bridal Sets",
    description:
      "Bespoke matched pairs crafted to interlock with micron-level precision.",
    spec: "GIA Certified · Matched",
    image: img("1573408301185-9146fe634ad0"),
    width: 800,
    height: 1000,
  },
  {
    id: "chokers",
    number: "07",
    name: "Chokers",
    description:
      "Low-profile collar lines engineered to sit flush along the collarbone.",
    spec: "950 Platinum · VVS1",
    image: img("1599643477877-530eb83abc8e"),
    width: 800,
    height: 1000,
  },
  {
    id: "bespoke",
    number: "08",
    name: "Bespoke",
    description:
      "One-of-one architectural commissions cut directly from rough stone.",
    spec: "Custom · 18K / PT950",
    image: img("1603561591411-07134e71a2a9"),
    width: 800,
    height: 1000,
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    alt: "Emerald cut solitaire macro view",
    category: "Solitaires",
    src: img("1605100804763-247f67b3557e", 1000, 1250),
    width: 800,
    height: 1000,
  },
  {
    id: 2,
    alt: "Recycled platinum band finishing",
    category: "Craftsmanship",
    src: img("1588444837495-c6cfeb53f32d", 1000, 1250),
    width: 800,
    height: 1000,
  },
  {
    id: 3,
    alt: "Tension-set necklace clasp detail",
    category: "Necklaces",
    src: img("1599643477877-530eb83abc8e", 1000, 1250),
    width: 800,
    height: 1000,
  },
  {
    id: 4,
    alt: "Bridal suite flat lay on warm stone",
    category: "Bridal",
    src: img("1573408301185-9146fe634ad0", 1000, 1250),
    width: 800,
    height: 1000,
  },
  {
    id: 5,
    alt: "Atelier diamond sorting tray",
    category: "Atelier",
    src: img("1603561591411-07134e71a2a9", 1000, 1250),
    width: 800,
    height: 1000,
  },
  {
    id: 6,
    alt: "Baguette stud earring profile",
    category: "Earrings",
    src: img("1535632066927-ab7c9ab60908", 1000, 1250),
    width: 800,
    height: 1000,
  },
];

export const CRAFTSMANSHIP_STEPS = [
  {
    step: "01",
    title: "Ethical Sourcing",
    duration: "Stage 01",
    description:
      "Every rough diamond is traced to certified conflict-free mines or precision lab ateliers with full documentation.",
  },
  {
    step: "02",
    title: "Optical Planning",
    duration: "Stage 02",
    description:
      "3D laser mapping simulates light return and facet symmetry before a single cut touches the stone.",
  },
  {
    step: "03",
    title: "Hand Setting",
    duration: "Stage 03",
    description:
      "Master setters mount each stone under 40× magnification into recycled 18K gold or 950 platinum.",
  },
  {
    step: "04",
    title: "Final Assay",
    duration: "Stage 04",
    description:
      "Independent grading, ultrasonic finish checks, and laser inscription seal every piece for life.",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "The ring feels less like jewellery and more like a piece of sculpture. Every edge is razor sharp yet effortless to wear.",
    author: "Aarav Mehta",
    location: "Mumbai",
    piece: "Emerald Solitaire",
  },
  {
    id: 2,
    quote:
      "No pushy showroom talk—just transparent sourcing, exact proportions, and a bridal set that locks together seamlessly.",
    author: "Rhea Kapoor",
    location: "Bengaluru",
    piece: "Bespoke Bridal Set",
  },
  {
    id: 3,
    quote:
      "I wanted minimal everyday diamonds that didn’t look dated. Diam nailed the weight, cut, and brutalist simplicity.",
    author: "Kabir Shah",
    location: "Surat",
    piece: "Flush-Set Band",
  },
];

import React, { useState, useMemo } from "react";
import {
  Home as HomeIcon, Search, MapPin, CheckCircle2, XCircle, Heart, MessageCircle,
  Phone, Upload, Calendar, Star, ShieldCheck, AlertTriangle, ChevronDown, Menu, X,
  Wifi, Car, UtensilsCrossed, Droplets, Zap, Users, Building2, FileText, Bell,
  Globe, ArrowRight, PlusCircle, LayoutGrid, ClipboardList, CreditCard, Download,
  Camera, BadgeCheck, LifeBuoy, Mail, Send, Sofa, Dumbbell, MapPinned, Scale,
  ArrowUpRight, Trash2, Info, Clock
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/* THEME                                                                   */
/* ---------------------------------------------------------------------- */

const THEME_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap');

.hs-app {
  --paper: #FBF1E4;
  --paper-deep: #F1E3CC;
  --panel: #FFFDF8;
  --ink: #241C15;
  --ink-soft: #6E5F4E;
  --indigo: #1F3A5F;
  --indigo-deep: #132840;
  --saffron: #E8940C;
  --saffron-deep: #C97800;
  --teal: #0E7C6B;
  --stamp: #A23B2E;
  --line: #E1CFAE;
  --success: #1E8A5F;
  --danger: #B23A2E;
  --white: #FFFFFF;
  font-family: 'Manrope', sans-serif;
  background: var(--paper);
  color: var(--ink);
}
.hs-app * { box-sizing: border-box; }
.hs-serif { font-family: 'Fraunces', serif; }
.hs-mono { font-family: 'IBM Plex Mono', monospace; }

.hs-perf {
  height: 1px;
  background-image: repeating-linear-gradient(to right, var(--line) 0 8px, transparent 8px 16px);
  position: relative;
  margin: 0;
}
.hs-perf::before, .hs-perf::after {
  content: ""; position: absolute; top: -7px; width: 14px; height: 14px;
  border-radius: 50%; background: var(--paper);
}
.hs-perf::before { left: -7px; } .hs-perf::after { right: -7px; }

.hs-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 4px;
  box-shadow: 0 1px 0 rgba(36,28,21,0.03);
}

.hs-btn {
  font-family: 'Manrope', sans-serif;
  font-weight: 700;
  border-radius: 4px;
  padding: 10px 18px;
  font-size: 14px;
  cursor: pointer;
  transition: transform .12s ease, opacity .12s ease;
  border: 1px solid transparent;
  display: inline-flex; align-items: center; gap: 8px;
  white-space: nowrap;
}
.hs-btn:active { transform: scale(0.97); }
.hs-btn-primary { background: var(--saffron); color: var(--indigo-deep); }
.hs-btn-primary:hover { background: var(--saffron-deep); }
.hs-btn-dark { background: var(--indigo); color: var(--white); }
.hs-btn-dark:hover { background: var(--indigo-deep); }
.hs-btn-outline { background: transparent; color: var(--indigo); border-color: var(--indigo); }
.hs-btn-outline:hover { background: var(--indigo); color: var(--white); }
.hs-btn-danger { background: transparent; color: var(--danger); border-color: var(--danger); }
.hs-btn-danger:hover { background: var(--danger); color: var(--white); }
.hs-btn-ghost { background: transparent; color: var(--ink-soft); }
.hs-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.hs-input, .hs-select, textarea.hs-input {
  font-family: 'Manrope', sans-serif;
  border: 1px solid var(--line);
  background: var(--white);
  border-radius: 4px;
  padding: 10px 12px;
  font-size: 14px;
  color: var(--ink);
  width: 100%;
}
.hs-input:focus, .hs-select:focus, textarea.hs-input:focus {
  outline: 2px solid var(--saffron); outline-offset: 1px; border-color: var(--saffron);
}
.hs-label { font-size: 12px; font-weight: 700; color: var(--ink-soft); text-transform: uppercase; letter-spacing: 0.04em; display: block; margin-bottom: 6px; }

.hs-tag {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 3px;
  text-transform: uppercase; letter-spacing: 0.03em;
}

.hs-stamp {
  display: inline-flex; align-items: center; gap: 5px;
  border: 2px solid var(--stamp); color: var(--stamp);
  padding: 3px 9px; border-radius: 3px; font-weight: 800; font-size: 11px;
  transform: rotate(-4deg); letter-spacing: 0.05em; text-transform: uppercase;
  font-family: 'IBM Plex Mono', monospace;
}

.hs-price-box {
  display: inline-flex; align-items: baseline; gap: 2px;
  font-family: 'IBM Plex Mono', monospace; font-weight: 600;
}

.hs-nav-link { font-weight: 600; font-size: 14px; color: var(--ink-soft); cursor: pointer; }
.hs-nav-link:hover { color: var(--indigo); }
.hs-nav-link.active { color: var(--saffron-deep); }

.hs-photo-slot {
  border-radius: 3px; position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  color: rgba(255,255,255,0.9);
}
.hs-photo-slot::after {
  content: "HOMESATHI"; position: absolute; bottom: 6px; right: 8px;
  font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 0.08em;
  color: rgba(255,255,255,0.55);
}

.hs-scrollx { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 8px; }
.hs-scrollx::-webkit-scrollbar { height: 6px; }
.hs-scrollx::-webkit-scrollbar-thumb { background: var(--line); border-radius: 4px; }

.hs-checkbox-row { display: flex; align-items: center; gap: 8px; font-size: 14px; padding: 6px 0; cursor: pointer; }
.hs-radio-tile {
  border: 1px solid var(--line); border-radius: 4px; padding: 10px 12px; cursor: pointer; font-size: 13px; font-weight: 600;
  display: flex; align-items: center; gap: 8px; background: var(--white);
}
.hs-radio-tile.active { border-color: var(--saffron); background: #FDF2DE; color: var(--saffron-deep); }

@media (max-width: 767px) {
  .hs-hide-mobile { display: none !important; }
}
@media (min-width: 768px) {
  .hs-hide-desktop { display: none !important; }
}
`;

/* ---------------------------------------------------------------------- */
/* COPY / LANGUAGE                                                        */
/* ---------------------------------------------------------------------- */

const DICT = {
  en: {
    tagline: "Apna ghar, apni shaan.",
    heroTitle: "Find a home you can trust — no broker drama, no guesswork.",
    heroSub: "Verified PGs, flats, houses and rooms across India. Search by budget, area and colony, apply directly, and move in with a proper rent agreement.",
    searchBtn: "Search homes",
    login: "Log in / Register",
    dashboard: "Dashboard",
  },
  hi: {
    tagline: "अपना घर, अपनी शान।",
    heroTitle: "एक ऐसा घर खोजें जिस पर आप भरोसा कर सकें — बिना दलाल के झंझट के।",
    heroSub: "पूरे भारत में सत्यापित PG, फ्लैट, घर और कमरे। बजट, इलाके और कॉलोनी से खोजें, सीधे आवेदन करें, और सही रेंट एग्रीमेंट के साथ शिफ्ट हों।",
    searchBtn: "घर खोजें",
    login: "लॉगिन / रजिस्टर",
    dashboard: "डैशबोर्ड",
  }
};

/* ---------------------------------------------------------------------- */
/* SAMPLE DATA                                                            */
/* ---------------------------------------------------------------------- */

const GRADIENTS = {
  PG: "linear-gradient(135deg,#E8940C,#C97800)",
  Flat: "linear-gradient(135deg,#1F3A5F,#132840)",
  House: "linear-gradient(135deg,#0E7C6B,#0A5F52)",
  Room: "linear-gradient(135deg,#A23B2E,#7E2C22)",
};

const FACILITY_META = {
  wifi: { label: "Wi-Fi", icon: Wifi },
  parking: { label: "Parking", icon: Car },
  power: { label: "Power backup", icon: Zap },
  water: { label: "24x7 Water", icon: Droplets },
  meals: { label: "Meals included", icon: UtensilsCrossed },
  furnished: { label: "Furnished", icon: Sofa },
  security: { label: "Security guard", icon: ShieldCheck },
  lift: { label: "Lift", icon: ArrowUpRight },
  gym: { label: "Gym", icon: Dumbbell },
};

const LISTINGS = [
  { id: 1, title: "Sunrise PG for Working Women", type: "PG", city: "Delhi", area: "Lajpat Nagar", colony: "Block A", price: 9500, deposit: 9500, forWhom: "Bachelor (Female)", furnished: "Furnished", verified: true, rating: 4.6, reviews: 132, availableFrom: "Immediate", facilities: ["meals", "wifi", "security", "power"], landlord: { name: "Meena Kapoor", verified: true, phone: "98xxxxxx12" }, desc: "A 3-storey PG run by a retired schoolteacher, five minutes from Lajpat Nagar market. Home-cooked meals twice a day, biometric entry, and a strict 11 PM gate — parents love it." },
  { id: 2, title: "2BHK Family Flat near Metro", type: "Flat", city: "Delhi", area: "Rohini Sector 7", colony: "Pocket C", price: 18000, deposit: 36000, forWhom: "Family", furnished: "Semi-Furnished", verified: true, rating: 4.3, reviews: 58, availableFrom: "1 Aug 2026", facilities: ["wifi", "parking", "power", "water", "lift"], landlord: { name: "Rajesh Bansal", verified: true, phone: "98xxxxxx45" }, desc: "Second-floor flat in a gated society, 400m from Rohini West metro. Modular kitchen, two balconies, covered parking for one car." },
  { id: 3, title: "Independent House with Terrace", type: "House", city: "Pune", area: "Kothrud", colony: "Near Paud Road", price: 32000, deposit: 64000, forWhom: "Family", furnished: "Unfurnished", verified: false, rating: 4.0, reviews: 12, availableFrom: "15 Jul 2026", facilities: ["parking", "water", "power"], landlord: { name: "Suresh Patil", verified: false, phone: "98xxxxxx78" }, desc: "Standalone 3BHK house with a private terrace and small garden. Quiet lane, walking distance from Kothrud bus depot." },
  { id: 4, title: "Single Room for Bachelors", type: "Room", city: "Bengaluru", area: "HSR Layout", colony: "Sector 2", price: 7000, deposit: 7000, forWhom: "Bachelor", furnished: "Semi-Furnished", verified: true, rating: 4.4, reviews: 41, availableFrom: "Immediate", facilities: ["wifi", "power", "water"], landlord: { name: "Kavya Rao", verified: true, phone: "98xxxxxx21" }, desc: "Independent room with attached bath on the first floor of a duplex. Landlord lives on the ground floor — no shared kitchen." },
  { id: 5, title: "Premium PG with Gym Access", type: "PG", city: "Bengaluru", area: "Koramangala", colony: "5th Block", price: 13500, deposit: 13500, forWhom: "Bachelor", furnished: "Furnished", verified: true, rating: 4.7, reviews: 203, availableFrom: "Immediate", facilities: ["wifi", "meals", "gym", "security", "power"], landlord: { name: "UrbanNest Stays Pvt. Ltd.", verified: true, phone: "98xxxxxx90" }, desc: "Managed co-living PG with daily housekeeping, in-house gym and a rooftop common area. Popular with IT professionals in Koramangala." },
  { id: 6, title: "Cosy 1BHK for Couples", type: "Flat", city: "Mumbai", area: "Andheri East", colony: "Chakala", price: 24000, deposit: 48000, forWhom: "Family", furnished: "Furnished", verified: true, rating: 4.2, reviews: 76, availableFrom: "1 Aug 2026", facilities: ["wifi", "parking", "lift", "water"], landlord: { name: "Farida Sheikh", verified: true, phone: "98xxxxxx33" }, desc: "Compact, well-lit 1BHK in a busy Andheri East lane, 10 minutes' walk from the station. Ideal for a working couple." },
  { id: 7, title: "Budget Room near IT Park", type: "Room", city: "Pune", area: "Hinjewadi", colony: "Phase 1", price: 6500, deposit: 6500, forWhom: "Bachelor", furnished: "Unfurnished", verified: false, rating: 3.9, reviews: 9, availableFrom: "Immediate", facilities: ["power", "water"], landlord: { name: "Ganesh Shinde", verified: false, phone: "98xxxxxx56" }, desc: "No-frills room on rent for someone who mostly needs a bed and a lock. Five-minute walk to the Hinjewadi Phase 1 shuttle stop." },
  { id: 8, title: "3BHK Villa for Joint Family", type: "House", city: "Hyderabad", area: "Gachibowli", colony: "Nanakramguda", price: 42000, deposit: 84000, forWhom: "Family", furnished: "Semi-Furnished", verified: true, rating: 4.5, reviews: 34, availableFrom: "1 Sep 2026", facilities: ["parking", "power", "water", "security", "lift"], landlord: { name: "Anand Reddy", verified: true, phone: "98xxxxxx67" }, desc: "Gated-community villa with three bedrooms, servant quarter, and 24-hour security. Close to the financial district." },
  { id: 9, title: "Girls PG with Home-Style Meals", type: "PG", city: "Chennai", area: "Adyar", colony: "Indira Nagar", price: 8800, deposit: 8800, forWhom: "Bachelor (Female)", furnished: "Furnished", verified: true, rating: 4.5, reviews: 97, availableFrom: "Immediate", facilities: ["meals", "wifi", "security"], landlord: { name: "Lakshmi Narayanan", verified: true, phone: "98xxxxxx01" }, desc: "Warden-managed PG for women with home-style South Indian meals and a curfew of 10:30 PM. CCTV in all common areas." },
];

const CITIES = ["Delhi", "Mumbai", "Bengaluru", "Pune", "Hyderabad", "Chennai"];

const REFUND_SLABS = [
  { range: "0 – 7 days into stay", pct: "90%" },
  { range: "8 – 15 days into stay", pct: "75%" },
  { range: "16 – 30 days into stay", pct: "50%" },
  { range: "31 – 60 days into stay", pct: "25%" },
  { range: "Over 60 days into stay", pct: "0% (deposit rules apply separately)" },
];

const FAQS = [
  { q: "Is Homesathi free for tenants?", a: "Yes. Browsing, applying and chatting with landlords costs nothing. You only pay when you accept an offer — the rent, deposit, and a one-time agreement fee." },
  { q: "How is a listing verified?", a: "Our team checks the property proof document, cross-checks the address, and does a phone verification call with the landlord before adding the green 'Verified' stamp." },
  { q: "How do refunds work if I'm not satisfied?", a: "If you move out early and file a review explaining why, we calculate a partial refund of your deposit based on how many days you stayed, using the slab shown on the Payments page." },
  { q: "Is my ID proof safe with you?", a: "Identity documents are encrypted, visible only to our verification team and the landlord you apply to, and are never shown publicly on your profile." },
  { q: "How does the rent agreement work?", a: "Once your application is accepted and the first payment clears, we auto-generate a PDF agreement for the exact tenancy period you and the landlord agreed on." },
  { q: "Can I message a landlord before applying?", a: "Yes — every listing page has a 'Message landlord' button so you can ask about the area, timings or house rules before you commit to applying." },
  { q: "What if I spot the same property listed twice?", a: "Report it using 'Report abuse' on the listing. Our duplicate-detection system also flags near-identical listings automatically for our moderation team." },
  { q: "How is fraud handled?", a: "Suspicious listings, fake photos or requests to pay outside the app can be reported from any dashboard. Confirmed fraud gets the landlord permanently delisted." },
];

const SAMPLE_REVIEWS = [
  { id: 1, name: "Ananya T.", property: "Sunrise PG for Working Women", rating: 5, text: "Stayed for 8 months. The warden is strict but fair, and meals are genuinely home-style. Would recommend to any parent worried about safety." },
  { id: 2, name: "Rohit M.", property: "2BHK Family Flat near Metro", rating: 4, text: "Good flat, minor delay in fixing a leaking tap but the landlord responded once I raised a complaint on the dashboard." },
  { id: 3, name: "Divya S.", property: "Budget Room near IT Park", rating: 3, text: "Room was as described but water supply was irregular for the first two weeks. Refund process for my early exit was smooth though." },
];

/* ---------------------------------------------------------------------- */
/* SMALL SHARED COMPONENTS                                                */
/* ---------------------------------------------------------------------- */

function Stamp({ label = "Verified", tone = "stamp" }) {
  const color = tone === "stamp" ? "var(--stamp)" : "var(--success)";
  return (
    <span className="hs-stamp" style={{ borderColor: color, color }}>
      <ShieldCheck size={12} /> {label}
    </span>
  );
}

function StarRating({ value, size = 14 }) {
  const full = Math.round(value);
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} fill={i <= full ? "#E8940C" : "none"} color="#E8940C" />
      ))}
    </span>
  );
}

function Price({ amount, suffix = "/mo" }) {
  return (
    <span className="hs-price-box" style={{ color: "var(--indigo)" }}>
      <span style={{ fontSize: 14 }}>₹</span>
      <span style={{ fontSize: 20 }}>{amount.toLocaleString("en-IN")}</span>
      <span style={{ fontSize: 12, color: "var(--ink-soft)", fontFamily: "Manrope" }}>{suffix}</span>
    </span>
  );
}

function FacilityChip({ id }) {
  const meta = FACILITY_META[id];
  if (!meta) return null;
  const Icon = meta.icon;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--ink-soft)", background: "var(--paper-deep)", padding: "5px 9px", borderRadius: 3 }}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function SectionTitle({ eyebrow, title, sub }) {
  return (
    <div style={{ marginBottom: 22 }}>
      {eyebrow && <div className="hs-mono" style={{ fontSize: 12, color: "var(--saffron-deep)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>{eyebrow}</div>}
      <h2 className="hs-serif" style={{ fontSize: 28, fontWeight: 700, color: "var(--indigo-deep)", margin: 0 }}>{title}</h2>
      {sub && <p style={{ color: "var(--ink-soft)", marginTop: 8, maxWidth: 560, lineHeight: 1.55 }}>{sub}</p>}
    </div>
  );
}

function PropertyCard({ listing, onView, onFavorite, isFavorite, onCompareToggle, isComparing, compareDisabled }) {
  return (
    <div className="hs-card" style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div className="hs-photo-slot" style={{ background: GRADIENTS[listing.type], height: 140 }}>
        <Camera size={28} color="rgba(255,255,255,0.85)" />
        <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 6 }}>
          <span className="hs-tag" style={{ background: "rgba(255,255,255,0.9)", color: "var(--indigo)" }}>{listing.type}</span>
        </div>
        <button
          onClick={() => onFavorite(listing.id)}
          aria-label="Save to favorites"
          style={{ position: "absolute", top: 8, right: 8, background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <Heart size={14} fill={isFavorite ? "#B23A2E" : "none"} color="#B23A2E" />
        </button>
      </div>
      <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
          <h3 className="hs-serif" style={{ fontSize: 16, fontWeight: 600, margin: 0, lineHeight: 1.3 }}>{listing.title}</h3>
          {listing.verified && <Stamp />}
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-soft)", display: "flex", alignItems: "center", gap: 4 }}>
          <MapPin size={13} /> {listing.area}, {listing.city}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {listing.facilities.slice(0, 3).map((f) => <FacilityChip key={f} id={f} />)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
          <Price amount={listing.price} />
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--ink-soft)" }}>
            <StarRating value={listing.rating} /> {listing.rating}
          </span>
        </div>
        <div className="hs-perf" style={{ margin: "4px 0" }} />
        <div style={{ display: "flex", gap: 8 }}>
          <button className="hs-btn hs-btn-dark" style={{ flex: 1, justifyContent: "center" }} onClick={() => onView(listing)}>
            View details
          </button>
          {onCompareToggle && (
            <label className="hs-checkbox-row" style={{ fontSize: 12, padding: 0 }}>
              <input type="checkbox" checked={isComparing} disabled={!isComparing && compareDisabled} onChange={() => onCompareToggle(listing.id)} />
              Compare
            </label>
          )}
        </div>
      </div>
    </div>
  );
}

function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((it, i) => (
        <div key={i} className="hs-card" style={{ overflow: "hidden" }}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            style={{ width: "100%", background: "transparent", border: "none", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left" }}
          >
            <span style={{ fontWeight: 700, fontSize: 14.5 }}>{it.q}</span>
            <ChevronDown size={18} style={{ transform: open === i ? "rotate(180deg)" : "none", transition: "transform .15s", flexShrink: 0 }} />
          </button>
          {open === i && <div style={{ padding: "0 16px 16px", color: "var(--ink-soft)", fontSize: 14, lineHeight: 1.6 }}>{it.a}</div>}
        </div>
      ))}
    </div>
  );
}

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", background: "var(--indigo-deep)", color: "white", padding: "12px 20px", borderRadius: 6, fontSize: 14, fontWeight: 600, zIndex: 200, display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
      <CheckCircle2 size={16} color="#E8940C" /> {message}
      <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer", opacity: 0.7 }}><X size={14} /></button>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* MAIN APP                                                               */
/* ---------------------------------------------------------------------- */

export default function Homesathi() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en");
  const [role, setRole] = useState(null);
  const [userName] = useState("Aditi Sharma");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState([2, 5]);
  const [recentlyViewed, setRecentlyViewed] = useState([1, 4, 6]);
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [selected, setSelected] = useState(LISTINGS[4]);
  const [toast, setToast] = useState("");
  const [applications, setApplications] = useState([
    { id: 1, propertyId: 5, status: "Accepted", date: "28 Jun 2026" },
    { id: 2, propertyId: 2, status: "Under review", date: "1 Jul 2026" },
    { id: 3, propertyId: 8, status: "Rejected", date: "20 Jun 2026" },
  ]);
  const [applicants, setApplicants] = useState([
    { id: 1, propertyId: 5, name: "Nikhil Verma", verified: true, status: "Pending", date: "2 Jul 2026" },
    { id: 2, propertyId: 5, name: "Sara Fernandes", verified: false, status: "Pending", date: "3 Jul 2026" },
    { id: 3, propertyId: 5, name: "Aditi Sharma", verified: true, status: "Accepted", date: "28 Jun 2026" },
  ]);
  const [complaints, setComplaints] = useState([
    { id: "HC-1042", category: "Property condition", status: "In progress", date: "30 Jun 2026" },
  ]);
  const [leads, setLeads] = useState([
    { name: "Prakash Iyer", phone: "98xxxxxx11", type: "Flat", date: "4 Jul 2026" },
  ]);

  const t = DICT[lang];

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2800); };

  const goto = (p) => { setPage(p); setMobileMenu(false); window?.scrollTo?.({ top: 0, behavior: "smooth" }); };

  const openProperty = (listing) => {
    setSelected(listing);
    setRecentlyViewed((r) => [listing.id, ...r.filter((id) => id !== listing.id)].slice(0, 6));
    goto("property");
  };

  const toggleFavorite = (id) => {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  };

  const toggleCompare = (id) => {
    setCompareList((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 3 ? [...c, id] : c));
  };

  const findListing = (id) => LISTINGS.find((l) => l.id === id);

  return (
    <div className="hs-app" style={{ minHeight: "100vh" }}>
      <style>{THEME_CSS}</style>
      <Nav page={page} goto={goto} lang={lang} setLang={setLang} role={role} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} t={t} />

      {page === "home" && <HomePage t={t} goto={goto} openProperty={openProperty} toggleFavorite={toggleFavorite} favorites={favorites} setLeads={setLeads} leads={leads} notify={notify} />}
      {page === "search" && <SearchPage openProperty={openProperty} toggleFavorite={toggleFavorite} favorites={favorites} compareList={compareList} toggleCompare={toggleCompare} showCompare={showCompare} setShowCompare={setShowCompare} />}
      {page === "property" && <PropertyPage listing={selected} goto={goto} openProperty={openProperty} toggleFavorite={toggleFavorite} favorites={favorites} notify={notify} setApplications={setApplications} />}
      {page === "auth" && <AuthPage goto={goto} setRole={setRole} notify={notify} />}
      {page === "tenant" && <TenantDashboard userName={userName} applications={applications} findListing={findListing} favorites={favorites} recentlyViewed={recentlyViewed} openProperty={openProperty} toggleFavorite={toggleFavorite} goto={goto} complaints={complaints} />}
      {page === "landlord" && <LandlordDashboard applicants={applicants} setApplicants={setApplicants} findListing={findListing} leads={leads} goto={goto} notify={notify} />}
      {page === "addProperty" && <AddPropertyPage goto={goto} notify={notify} />}
      {page === "payments" && <PaymentsPage listing={selected} goto={goto} notify={notify} />}
      {page === "agreement" && <AgreementPage listing={selected} goto={goto} notify={notify} />}
      {page === "reviews" && <ReviewsPage />}
      {page === "support" && <SupportPage complaints={complaints} setComplaints={setComplaints} notify={notify} />}
      {page === "about" && <AboutPage />}
      {page === "contact" && <ContactPage notify={notify} />}
      {page === "faq" && <FaqPage />}

      <Footer goto={goto} />
      <WhatsAppButton />
      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* NAV + FOOTER                                                           */
/* ---------------------------------------------------------------------- */

function Nav({ page, goto, lang, setLang, role, mobileMenu, setMobileMenu, t }) {
  const links = [
    ["home", "Home"], ["search", "Search"], ["about", "About"], ["contact", "Contact"], ["faq", "FAQ"],
  ];
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--paper)", borderBottom: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => goto("home")}>
          <div style={{ width: 34, height: 34, borderRadius: 6, background: "var(--indigo)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <HomeIcon size={18} color="#E8940C" />
          </div>
          <div>
            <div className="hs-serif" style={{ fontWeight: 700, fontSize: 19, lineHeight: 1, color: "var(--indigo-deep)" }}>Homesathi</div>
            <div className="hs-mono" style={{ fontSize: 9.5, color: "var(--ink-soft)", letterSpacing: "0.05em" }}>{t.tagline}</div>
          </div>
        </div>

        <nav className="hs-hide-mobile" style={{ display: "flex", gap: 26, alignItems: "center" }}>
          {links.map(([id, label]) => (
            <span key={id} className={`hs-nav-link ${page === id ? "active" : ""}`} onClick={() => goto(id)}>{label}</span>
          ))}
        </nav>

        <div className="hs-hide-mobile" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button className="hs-btn hs-btn-ghost" onClick={() => setLang(lang === "en" ? "hi" : "en")}>
            <Globe size={15} /> {lang === "en" ? "हिंदी" : "EN"}
          </button>
          {role && (
            <button className="hs-btn hs-btn-outline" onClick={() => goto(role === "landlord" ? "landlord" : "tenant")}>
              <LayoutGrid size={15} /> {t.dashboard}
            </button>
          )}
          <button className="hs-btn hs-btn-primary" onClick={() => goto("auth")}>{t.login}</button>
        </div>

        <button className="hs-hide-desktop hs-btn hs-btn-ghost" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileMenu && (
        <div className="hs-hide-desktop" style={{ padding: "8px 20px 18px", display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid var(--line)" }}>
          {links.map(([id, label]) => (
            <span key={id} className={`hs-nav-link ${page === id ? "active" : ""}`} onClick={() => goto(id)}>{label}</span>
          ))}
          {role && <span className="hs-nav-link" onClick={() => goto(role === "landlord" ? "landlord" : "tenant")}>{t.dashboard}</span>}
          <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} onClick={() => goto("auth")}>{t.login}</button>
          <button className="hs-btn hs-btn-outline" style={{ justifyContent: "center" }} onClick={() => setLang(lang === "en" ? "hi" : "en")}>
            <Globe size={15} /> Switch to {lang === "en" ? "हिंदी" : "English"}
          </button>
        </div>
      )}
    </header>
  );
}

function Footer({ goto }) {
  const col = (title, items) => (
    <div>
      <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 12, color: "var(--white)" }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map(([label, id]) => (
          <span key={label} onClick={() => id && goto(id)} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", cursor: id ? "pointer" : "default" }}>{label}</span>
        ))}
      </div>
    </div>
  );
  return (
    <footer style={{ background: "var(--indigo-deep)", color: "white", marginTop: 60 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "48px 20px 24px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32 }}>
        <div>
          <div className="hs-serif" style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <HomeIcon size={18} color="#E8940C" /> Homesathi
          </div>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, maxWidth: 260 }}>
            A rental marketplace built for how India actually rents — verified listings, direct applications, and agreements you can trust.
          </p>
        </div>
        {col("For tenants", [["Search homes", "search"], ["How refunds work", "payments"], ["Raise a complaint", "support"], ["FAQ", "faq"]])}
        {col("For landlords", [["List a property", "addProperty"], ["Landlord dashboard", "landlord"], ["Verification", "about"]])}
        {col("Company", [["About us", "about"], ["Contact", "contact"], ["Privacy policy", null], ["Terms of service", null]])}
      </div>
      <div className="hs-perf" style={{ maxWidth: 1180, margin: "0 auto" }} />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "18px 20px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
        <span>© 2026 Homesathi Rentals Pvt. Ltd. All rights reserved.</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6 }}><ShieldCheck size={13} /> Secure payments · Verified listings</span>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="#"
      onClick={(e) => e.preventDefault()}
      style={{
        position: "fixed", bottom: 22, right: 22, background: "#1E8A5F", color: "white",
        width: 52, height: 52, borderRadius: "50%", display: "flex", alignItems: "center",
        justifyContent: "center", boxShadow: "0 6px 18px rgba(0,0,0,0.25)", zIndex: 150,
      }}
      aria-label="Chat on WhatsApp"
      title="Chat with Homesathi support on WhatsApp"
    >
      <MessageCircle size={24} />
    </a>
  );
}

/* ---------------------------------------------------------------------- */
/* HOME PAGE                                                              */
/* ---------------------------------------------------------------------- */

function HomePage({ t, goto, openProperty, toggleFavorite, favorites, setLeads, leads, notify }) {
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", type: "Flat" });

  const submitLead = (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    setLeads([{ ...leadForm, date: "Today" }, ...leads]);
    setLeadForm({ name: "", phone: "", type: "Flat" });
    notify("Thanks! Our team will call you within 24 hours to list your property.");
  };

  return (
    <>
      {/* HERO */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "48px 20px 30px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40, alignItems: "center" }}>
        <div>
          <div className="hs-tag" style={{ background: "#FDF2DE", color: "var(--saffron-deep)", marginBottom: 16 }}>
            <ShieldCheck size={12} /> 12,400+ verified listings
          </div>
          <h1 className="hs-serif" style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.15, color: "var(--indigo-deep)", margin: 0 }}>
            {t.heroTitle}
          </h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 16, lineHeight: 1.6, marginTop: 16, maxWidth: 520 }}>{t.heroSub}</p>

          <SearchWidget goto={goto} t={t} />

          <div style={{ display: "flex", gap: 28, marginTop: 26, flexWrap: "wrap" }}>
            {[["12,400+", "Verified listings"], ["48", "Cities covered"], ["1.1L+", "Tenants housed"], ["<2 hrs", "Avg. landlord response"]].map(([n, l]) => (
              <div key={l}>
                <div className="hs-mono" style={{ fontSize: 20, fontWeight: 600, color: "var(--indigo)" }}>{n}</div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hs-card hs-hide-mobile" style={{ padding: 22, position: "relative" }}>
          <div style={{ fontSize: 11, color: "var(--ink-soft)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700, marginBottom: 12 }}>Rent Passbook · Preview</div>
          {LISTINGS.slice(0, 3).map((l) => (
            <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px dashed var(--line)" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{l.title}</div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{l.area}, {l.city}</div>
              </div>
              <Price amount={l.price} />
            </div>
          ))}
          <div style={{ marginTop: 12, textAlign: "right" }}>
            <span className="hs-nav-link" onClick={() => goto("search")} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              See all listings <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </section>

      <div className="hs-perf" style={{ maxWidth: 1180, margin: "10px auto" }} />

      {/* FEATURED LISTINGS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px" }}>
        <SectionTitle eyebrow="Fresh on Homesathi" title="Featured homes this week" sub="A mix of PGs, flats and houses picked from cities where we see the most demand right now." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
          {LISTINGS.slice(0, 6).map((l) => (
            <PropertyCard key={l.id} listing={l} onView={openProperty} onFavorite={toggleFavorite} isFavorite={favorites.includes(l.id)} />
          ))}
        </div>
      </section>

      <div className="hs-perf" style={{ maxWidth: 1180, margin: "10px auto" }} />

      {/* HOW IT WORKS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px" }}>
        <SectionTitle eyebrow="The process" title="From search to move-in, in four steps" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 18 }}>
          {[
            ["01", "Register & verify", "Sign up with your mobile number and Gmail ID. Upload ID proof once — it's reused for every application."],
            ["02", "Choose your role", "Tell us if you're looking for a home or listing one. Your dashboard is built around that choice."],
            ["03", "Browse & apply", "Filter by budget, area and colony, then apply directly from the listing. No middlemen, no site visits with strangers."],
            ["04", "Move in with paperwork", "Once accepted and paid, your rent agreement PDF is generated automatically for your tenancy period."],
          ].map(([n, title, body]) => (
            <div key={n} className="hs-card" style={{ padding: 18 }}>
              <div className="hs-mono" style={{ color: "var(--saffron)", fontWeight: 700, fontSize: 20 }}>{n}</div>
              <div style={{ fontWeight: 700, marginTop: 8, marginBottom: 6 }}>{title}</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.55 }}>{body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CITY TILES */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "10px 20px 40px" }}>
        <SectionTitle eyebrow="Where we operate" title="Popular cities to rent in" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px,1fr))", gap: 14 }}>
          {CITIES.map((c) => (
            <div key={c} className="hs-card" style={{ padding: "16px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }} onClick={() => goto("search")}>
              <MapPinned size={18} color="var(--indigo)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{c}</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>{LISTINGS.filter((l) => l.city === c).length} listings</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="hs-perf" style={{ maxWidth: 1180, margin: "10px auto" }} />

      {/* LANDLORD CTA + LEAD FORM */}
      <section style={{ background: "var(--indigo)", marginTop: 20 }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 20px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "center" }}>
          <div style={{ color: "white" }}>
            <div className="hs-tag" style={{ background: "rgba(232,148,12,0.18)", color: "#F5B84E", marginBottom: 14 }}>For landlords</div>
            <h2 className="hs-serif" style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>List your property in under 5 minutes</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", marginTop: 12, lineHeight: 1.6, maxWidth: 460 }}>
              Add photos, set your price, and start receiving applicants today. Verified listings get roughly 3x more genuine enquiries.
            </p>
            <ul style={{ marginTop: 16, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {["No listing fee to get started", "Accept or reject applicants from your dashboard", "We handle the rent agreement paperwork"].map((f) => (
                <li key={f} style={{ display: "flex", gap: 8, fontSize: 13.5, color: "rgba(255,255,255,0.85)" }}><CheckCircle2 size={16} color="#E8940C" /> {f}</li>
              ))}
            </ul>
          </div>
          <form onSubmit={submitLead} className="hs-card" style={{ padding: 20, background: "white" }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>Get a call back about listing</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label className="hs-label">Your name</label>
                <input className="hs-input" value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} placeholder="e.g. Prakash Iyer" />
              </div>
              <div>
                <label className="hs-label">Mobile number</label>
                <input className="hs-input" value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} placeholder="10-digit mobile number" />
              </div>
              <div>
                <label className="hs-label">Property type</label>
                <select className="hs-select" value={leadForm.type} onChange={(e) => setLeadForm({ ...leadForm, type: e.target.value })}>
                  {["Flat", "House", "PG", "Room"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} type="submit">Request a call back</button>
            </div>
          </form>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 20px" }}>
        <SectionTitle eyebrow="From the community" title="What tenants and landlords say" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px,1fr))", gap: 18 }}>
          {SAMPLE_REVIEWS.map((r) => (
            <div key={r.id} className="hs-card" style={{ padding: 18 }}>
              <StarRating value={r.rating} />
              <p style={{ fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.6, margin: "10px 0" }}>"{r.text}"</p>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{r.name}</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>{r.property}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SearchWidget({ goto, t }) {
  const [type, setType] = useState("Any");
  const [city, setCity] = useState("Delhi");
  const [budget, setBudget] = useState("Any");
  return (
    <div className="hs-card" style={{ marginTop: 26, padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr auto", gap: 10 }}>
      <div>
        <label className="hs-label">Property type</label>
        <select className="hs-select" value={type} onChange={(e) => setType(e.target.value)}>
          {["Any", "PG", "Flat", "House", "Room"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="hs-label">City</label>
        <select className="hs-select" value={city} onChange={(e) => setCity(e.target.value)}>
          {CITIES.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div>
        <label className="hs-label">Budget</label>
        <select className="hs-select" value={budget} onChange={(e) => setBudget(e.target.value)}>
          {["Any", "Under ₹8,000", "₹8,000 – ₹15,000", "₹15,000 – ₹25,000", "Above ₹25,000"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end" }}>
        <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => goto("search")}>
          <Search size={16} /> {t.searchBtn}
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* SEARCH RESULTS PAGE                                                    */
/* ---------------------------------------------------------------------- */

function SearchPage({ openProperty, toggleFavorite, favorites, compareList, toggleCompare, showCompare, setShowCompare }) {
  const [filters, setFilters] = useState({
    types: [], furnished: "Any", occupant: "Any", verifiedOnly: false, availableNow: false, minBudget: "", maxBudget: "", sort: "relevance",
  });
  const [showMap, setShowMap] = useState(false);

  const toggleType = (type) => {
    setFilters((f) => ({ ...f, types: f.types.includes(type) ? f.types.filter((t) => t !== type) : [...f.types, type] }));
  };

  const results = useMemo(() => {
    let r = LISTINGS.filter((l) => {
      if (filters.types.length && !filters.types.includes(l.type)) return false;
      if (filters.furnished !== "Any" && l.furnished !== filters.furnished) return false;
      if (filters.occupant !== "Any" && !l.forWhom.toLowerCase().includes(filters.occupant.toLowerCase())) return false;
      if (filters.verifiedOnly && !l.verified) return false;
      if (filters.availableNow && l.availableFrom !== "Immediate") return false;
      if (filters.minBudget && l.price < Number(filters.minBudget)) return false;
      if (filters.maxBudget && l.price > Number(filters.maxBudget)) return false;
      return true;
    });
    if (filters.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    if (filters.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    if (filters.sort === "rating") r = [...r].sort((a, b) => b.rating - a.rating);
    return r;
  }, [filters]);

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "30px 20px 100px", display: "grid", gridTemplateColumns: "260px 1fr", gap: 26 }}>
      {/* FILTERS */}
      <aside className="hs-card hs-hide-mobile" style={{ padding: 18, height: "fit-content", position: "sticky", top: 90 }}>
        <div style={{ fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}><ClipboardList size={16} /> Filters</div>

        <div style={{ marginBottom: 16 }}>
          <label className="hs-label">Property type</label>
          {["PG", "Flat", "House", "Room"].map((type) => (
            <label key={type} className="hs-checkbox-row">
              <input type="checkbox" checked={filters.types.includes(type)} onChange={() => toggleType(type)} /> {type}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label className="hs-label">Budget (₹/month)</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="hs-input" placeholder="Min" value={filters.minBudget} onChange={(e) => setFilters({ ...filters, minBudget: e.target.value })} />
            <input className="hs-input" placeholder="Max" value={filters.maxBudget} onChange={(e) => setFilters({ ...filters, maxBudget: e.target.value })} />
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label className="hs-label">Furnishing</label>
          <select className="hs-select" value={filters.furnished} onChange={(e) => setFilters({ ...filters, furnished: e.target.value })}>
            {["Any", "Furnished", "Semi-Furnished", "Unfurnished"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label className="hs-label">Meant for</label>
          <select className="hs-select" value={filters.occupant} onChange={(e) => setFilters({ ...filters, occupant: e.target.value })}>
            {["Any", "Bachelor", "Family"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>

        <label className="hs-checkbox-row"><input type="checkbox" checked={filters.availableNow} onChange={(e) => setFilters({ ...filters, availableNow: e.target.checked })} /> Available immediately</label>
        <label className="hs-checkbox-row"><input type="checkbox" checked={filters.verifiedOnly} onChange={(e) => setFilters({ ...filters, verifiedOnly: e.target.checked })} /> Verified listings only</label>

        <button className="hs-btn hs-btn-outline" style={{ width: "100%", justifyContent: "center", marginTop: 12 }} onClick={() => setShowMap(!showMap)}>
          <MapPin size={15} /> {showMap ? "Hide map" : "View on map"}
        </button>
      </aside>

      {/* RESULTS */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div style={{ fontWeight: 700 }}>{results.length} homes found</div>
          <select className="hs-select" style={{ width: 200 }} value={filters.sort} onChange={(e) => setFilters({ ...filters, sort: e.target.value })}>
            <option value="relevance">Sort: Relevance</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
            <option value="rating">Highest rated</option>
          </select>
        </div>

        {showMap && (
          <div className="hs-card" style={{ height: 180, marginBottom: 18, position: "relative", background: "var(--paper-deep)", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
            {results.slice(0, 6).map((l, i) => (
              <div key={l.id} title={l.title} style={{ position: "absolute", left: `${12 + i * 14}%`, top: `${20 + (i % 3) * 25}%`, width: 22, height: 22, borderRadius: "50% 50% 50% 0", background: "var(--stamp)", transform: "rotate(-45deg)" }} />
            ))}
            <div style={{ position: "absolute", bottom: 8, left: 8, fontSize: 11, color: "var(--ink-soft)", background: "white", padding: "3px 8px", borderRadius: 3 }}>Map view is illustrative — pins show approximate location</div>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))", gap: 18 }}>
          {results.map((l) => (
            <PropertyCard key={l.id} listing={l} onView={openProperty} onFavorite={toggleFavorite} isFavorite={favorites.includes(l.id)} onCompareToggle={toggleCompare} isComparing={compareList.includes(l.id)} compareDisabled={compareList.length >= 3} />
          ))}
          {results.length === 0 && (
            <div className="hs-card" style={{ padding: 30, textAlign: "center", gridColumn: "1/-1", color: "var(--ink-soft)" }}>
              No listings match these filters yet. Try widening your budget or clearing a filter.
            </div>
          )}
        </div>
      </div>

      {compareList.length > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "var(--indigo-deep)", color: "white", padding: "14px 20px", display: "flex", justifyContent: "center", gap: 20, alignItems: "center", zIndex: 120 }}>
          <span style={{ fontSize: 13.5 }}><Scale size={15} style={{ verticalAlign: "-3px", marginRight: 6 }} />{compareList.length} selected for comparison</span>
          <button className="hs-btn hs-btn-primary" onClick={() => setShowCompare(true)}>Compare now</button>
        </div>
      )}

      {showCompare && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setShowCompare(false)}>
          <div className="hs-card" style={{ background: "white", maxWidth: 800, width: "100%", maxHeight: "80vh", overflow: "auto", padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div className="hs-serif" style={{ fontSize: 20, fontWeight: 700 }}>Property comparison</div>
              <button className="hs-btn hs-btn-ghost" onClick={() => setShowCompare(false)}><X size={18} /></button>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <tbody>
                {[
                  ["", ...compareList.map((id) => LISTINGS.find((l) => l.id === id).title)],
                  ["Rent / month", ...compareList.map((id) => `₹${LISTINGS.find((l) => l.id === id).price.toLocaleString("en-IN")}`)],
                  ["Deposit", ...compareList.map((id) => `₹${LISTINGS.find((l) => l.id === id).deposit.toLocaleString("en-IN")}`)],
                  ["Type", ...compareList.map((id) => LISTINGS.find((l) => l.id === id).type)],
                  ["Furnishing", ...compareList.map((id) => LISTINGS.find((l) => l.id === id).furnished)],
                  ["Rating", ...compareList.map((id) => LISTINGS.find((l) => l.id === id).rating)],
                  ["Verified", ...compareList.map((id) => (LISTINGS.find((l) => l.id === id).verified ? "Yes" : "No"))],
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--line)" }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: "10px 12px", fontWeight: i === 0 ? 700 : 400, color: i === 0 ? "var(--indigo)" : "var(--ink)" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* PROPERTY DETAILS PAGE                                                  */
/* ---------------------------------------------------------------------- */

function PropertyPage({ listing, goto, openProperty, toggleFavorite, favorites, notify, setApplications }) {
  const [showApply, setShowApply] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatLog, setChatLog] = useState([{ from: "landlord", text: "Hi! Happy to answer any questions about the property." }]);
  const [chatInput, setChatInput] = useState("");
  const [applyForm, setApplyForm] = useState({ moveIn: "", people: "1", message: "" });

  if (!listing) {
    return (
      <div style={{ maxWidth: 700, margin: "60px auto", textAlign: "center" }}>
        <p>No property selected yet.</p>
        <button className="hs-btn hs-btn-primary" onClick={() => goto("search")}>Browse listings</button>
      </div>
    );
  }

  const isFav = favorites.includes(listing.id);

  const submitApplication = (e) => {
    e.preventDefault();
    setApplications((apps) => [{ id: Date.now(), propertyId: listing.id, status: "Applied", date: "Today" }, ...apps]);
    setShowApply(false);
    notify("Application sent! Track its status from your Tenant Dashboard.");
  };

  const sendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatLog((c) => [...c, { from: "me", text: chatInput }]);
    setChatInput("");
    setTimeout(() => setChatLog((c) => [...c, { from: "landlord", text: "Sure, I'll share more details shortly." }]), 700);
  };

  const similar = LISTINGS.filter((l) => l.id !== listing.id && l.type === listing.type).slice(0, 3);

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "24px 20px 60px" }}>
      <span className="hs-nav-link" onClick={() => goto("search")}>← Back to search</span>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 16 }}>
        <div className="hs-photo-slot" style={{ gridColumn: "span 2", gridRow: "span 2", height: 240, background: GRADIENTS[listing.type] }}><Camera size={34} color="rgba(255,255,255,0.85)" /></div>
        <div className="hs-photo-slot" style={{ height: 116, background: GRADIENTS[listing.type], opacity: 0.85 }}><Camera size={20} color="rgba(255,255,255,0.8)" /></div>
        <div className="hs-photo-slot" style={{ height: 116, background: GRADIENTS[listing.type], opacity: 0.75 }}><Camera size={20} color="rgba(255,255,255,0.8)" /></div>
        <div className="hs-photo-slot" style={{ height: 116, background: GRADIENTS[listing.type], opacity: 0.7 }}>
          <span style={{ fontSize: 11, background: "rgba(0,0,0,0.4)", padding: "3px 8px", borderRadius: 3 }}>▶ Video tour</span>
        </div>
        <div className="hs-photo-slot" style={{ height: 116, background: GRADIENTS[listing.type], opacity: 0.65 }}>+4 more</div>
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 6, display: "flex", alignItems: "center", gap: 5 }}>
        <ShieldCheck size={12} /> All photos and videos are watermarked to protect the landlord's content.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 30, marginTop: 26 }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div>
              <h1 className="hs-serif" style={{ fontSize: 26, fontWeight: 700, margin: 0 }}>{listing.title}</h1>
              <div style={{ color: "var(--ink-soft)", display: "flex", alignItems: "center", gap: 5, marginTop: 6, fontSize: 14 }}>
                <MapPin size={14} /> {listing.area}, {listing.colony}, {listing.city}
              </div>
            </div>
            {listing.verified && <Stamp />}
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
            <Price amount={listing.price} />
            <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>Security deposit: <b className="hs-mono">₹{listing.deposit.toLocaleString("en-IN")}</b></div>
          </div>

          <p style={{ marginTop: 18, color: "var(--ink-soft)", lineHeight: 1.65, fontSize: 14.5 }}>{listing.desc}</p>

          <div style={{ display: "flex", gap: 20, marginTop: 8, flexWrap: "wrap", fontSize: 13 }}>
            <span><b>Furnishing:</b> {listing.furnished}</span>
            <span><b>Meant for:</b> {listing.forWhom}</span>
            <span><b>Available from:</b> {listing.availableFrom}</span>
          </div>

          <div className="hs-perf" style={{ margin: "20px 0" }} />

          <div style={{ fontWeight: 700, marginBottom: 10 }}>Facilities</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {listing.facilities.map((f) => <FacilityChip key={f} id={f} />)}
          </div>

          <div className="hs-perf" style={{ margin: "20px 0" }} />

          <div style={{ fontWeight: 700, marginBottom: 10 }}>Availability calendar</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, maxWidth: 320 }}>
            {Array.from({ length: 28 }, (_, i) => (
              <div key={i} style={{ aspectRatio: "1", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10.5, background: i > 10 ? "#DCEEE6" : "var(--paper-deep)", color: i > 10 ? "var(--success)" : "var(--ink-soft)" }}>{i + 1}</div>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: "var(--ink-soft)", marginTop: 6 }}>Green dates are open for move-in this month.</div>

          <div className="hs-perf" style={{ margin: "20px 0" }} />

          <div style={{ fontWeight: 700, marginBottom: 10 }}>Ratings & reviews</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <StarRating value={listing.rating} size={16} /> <b>{listing.rating}</b> <span style={{ color: "var(--ink-soft)", fontSize: 13 }}>({listing.reviews} reviews)</span>
          </div>
          {SAMPLE_REVIEWS.slice(0, 2).map((r) => (
            <div key={r.id} style={{ borderTop: "1px solid var(--line)", padding: "10px 0" }}>
              <StarRating value={r.rating} size={12} />
              <p style={{ fontSize: 13.5, color: "var(--ink-soft)", margin: "6px 0" }}>"{r.text}"</p>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{r.name}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="hs-card" style={{ padding: 18, position: "sticky", top: 90 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--indigo)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                {listing.landlord.name.charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{listing.landlord.name}</div>
                {listing.landlord.verified ? <div style={{ fontSize: 11, color: "var(--success)", display: "flex", alignItems: "center", gap: 4 }}><BadgeCheck size={12} /> Verified landlord</div> : <div style={{ fontSize: 11, color: "var(--ink-soft)" }}>Not yet verified</div>}
              </div>
            </div>

            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }} onClick={() => setShowApply(true)}>Apply now</button>
            <button className="hs-btn hs-btn-outline" style={{ width: "100%", justifyContent: "center", marginBottom: 8 }} onClick={() => setShowChat(!showChat)}><MessageCircle size={15} /> Message landlord</button>
            <button className="hs-btn hs-btn-ghost" style={{ width: "100%", justifyContent: "center" }} onClick={() => toggleFavorite(listing.id)}>
              <Heart size={15} fill={isFav ? "#B23A2E" : "none"} color="#B23A2E" /> {isFav ? "Saved to favorites" : "Save to favorites"}
            </button>

            {showChat && (
              <div style={{ marginTop: 14, borderTop: "1px solid var(--line)", paddingTop: 12 }}>
                <div style={{ maxHeight: 140, overflowY: "auto", display: "flex", flexDirection: "column", gap: 6, marginBottom: 8 }}>
                  {chatLog.map((m, i) => (
                    <div key={i} style={{ alignSelf: m.from === "me" ? "flex-end" : "flex-start", background: m.from === "me" ? "var(--saffron)" : "var(--paper-deep)", color: m.from === "me" ? "var(--indigo-deep)" : "var(--ink)", padding: "6px 10px", borderRadius: 8, fontSize: 12.5, maxWidth: "85%" }}>{m.text}</div>
                  ))}
                </div>
                <form onSubmit={sendChat} style={{ display: "flex", gap: 6 }}>
                  <input className="hs-input" style={{ fontSize: 12.5 }} placeholder="Type a message…" value={chatInput} onChange={(e) => setChatInput(e.target.value)} />
                  <button className="hs-btn hs-btn-dark" type="submit"><Send size={14} /></button>
                </form>
              </div>
            )}

            <div className="hs-perf" style={{ margin: "14px 0" }} />
            <div style={{ fontSize: 11.5, color: "var(--ink-soft)", display: "flex", gap: 6, alignItems: "flex-start" }}>
              <AlertTriangle size={13} style={{ flexShrink: 0, marginTop: 1 }} />
              Never pay outside Homesathi. <span className="hs-nav-link" style={{ fontSize: 11.5 }} onClick={() => goto("support")}>Report abuse</span>
            </div>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <SectionTitle title="Similar homes nearby" />
          <div className="hs-scrollx">
            {similar.map((l) => (
              <div key={l.id} style={{ minWidth: 240 }}>
                <PropertyCard listing={l} onView={openProperty} onFavorite={toggleFavorite} isFavorite={favorites.includes(l.id)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {showApply && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => setShowApply(false)}>
          <form onSubmit={submitApplication} className="hs-card" style={{ background: "white", maxWidth: 420, width: "100%", padding: 24 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div className="hs-serif" style={{ fontSize: 19, fontWeight: 700 }}>Apply for this home</div>
              <button type="button" className="hs-btn hs-btn-ghost" onClick={() => setShowApply(false)}><X size={16} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label className="hs-label">Preferred move-in date</label>
                <input type="date" className="hs-input" value={applyForm.moveIn} onChange={(e) => setApplyForm({ ...applyForm, moveIn: e.target.value })} required />
              </div>
              <div>
                <label className="hs-label">Number of occupants</label>
                <select className="hs-select" value={applyForm.people} onChange={(e) => setApplyForm({ ...applyForm, people: e.target.value })}>
                  {[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="hs-label">A short note to the landlord</label>
                <textarea className="hs-input" rows={3} placeholder="e.g. I work at a nearby office and can share ID proof right away." value={applyForm.message} onChange={(e) => setApplyForm({ ...applyForm, message: e.target.value })} />
              </div>
              <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} type="submit">Send application</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* AUTH PAGE                                                              */
/* ---------------------------------------------------------------------- */

function AuthPage({ goto, setRole, notify }) {
  const [step, setStep] = useState("mobile");
  const [mode, setMode] = useState("login");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [chosenRole, setChosenRole] = useState(null);
  const [prefs, setPrefs] = useState({ city: "Delhi", area: "", colony: "" });

  const finishAuth = (r) => {
    setRole(r);
    notify(mode === "login" ? "Welcome back!" : "Account created successfully!");
    goto(r === "landlord" ? "landlord" : "tenant");
  };

  return (
    <div style={{ maxWidth: 440, margin: "40px auto 80px", padding: "0 20px" }}>
      <div className="hs-card" style={{ padding: 28 }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "var(--paper-deep)", padding: 4, borderRadius: 6 }}>
          {["login", "register"].map((m) => (
            <button key={m} onClick={() => setMode(m)} className="hs-btn" style={{ flex: 1, justifyContent: "center", background: mode === m ? "white" : "transparent", color: mode === m ? "var(--indigo)" : "var(--ink-soft)", boxShadow: mode === m ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>
              {m === "login" ? "Log in" : "Register"}
            </button>
          ))}
        </div>

        {step === "mobile" && (
          <>
            <div className="hs-label">Mobile number</div>
            <input className="hs-input" placeholder="10-digit mobile number" value={mobile} onChange={(e) => setMobile(e.target.value)} style={{ marginBottom: 12 }} />
            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginBottom: 12 }} onClick={() => setStep("otp")} disabled={mobile.length < 10}>
              <Phone size={15} /> Send OTP
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "14px 0", color: "var(--ink-soft)", fontSize: 12 }}>
              <div style={{ flex: 1, height: 1, background: "var(--line)" }} /> or <div style={{ flex: 1, height: 1, background: "var(--line)" }} />
            </div>
            <button className="hs-btn hs-btn-outline" style={{ width: "100%", justifyContent: "center" }} onClick={() => setStep("role")}>
              <Mail size={15} /> Continue with Gmail
            </button>
          </>
        )}

        {step === "otp" && (
          <>
            <div className="hs-label">Enter the 4-digit OTP sent to {mobile || "your number"}</div>
            <div style={{ display: "flex", gap: 8, margin: "10px 0 16px" }}>
              {otp.map((d, i) => (
                <input key={i} maxLength={1} className="hs-input" style={{ textAlign: "center", fontSize: 18 }} value={d} onChange={(e) => { const n = [...otp]; n[i] = e.target.value.replace(/\D/g, ""); setOtp(n); }} />
              ))}
            </div>
            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => setStep("role")}>Verify & continue</button>
          </>
        )}

        {step === "role" && (
          <>
            <div className="hs-label" style={{ marginBottom: 10 }}>I want to…</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className={`hs-radio-tile ${chosenRole === "tenant" ? "active" : ""}`} onClick={() => setChosenRole("tenant")}>
                <Users size={18} /> Find a room, PG, flat or house to rent
              </div>
              <div className={`hs-radio-tile ${chosenRole === "landlord" ? "active" : ""}`} onClick={() => setChosenRole("landlord")}>
                <Building2 size={18} /> List my property for rent
              </div>
            </div>
            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }} disabled={!chosenRole} onClick={() => setStep(chosenRole === "tenant" ? "prefs" : "verify")}>
              Continue
            </button>
          </>
        )}

        {step === "prefs" && (
          <>
            <div className="hs-label" style={{ marginBottom: 10 }}>Where are you looking to rent?</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <select className="hs-select" value={prefs.city} onChange={(e) => setPrefs({ ...prefs, city: e.target.value })}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>
              <input className="hs-input" placeholder="Preferred area (e.g. Koramangala)" value={prefs.area} onChange={(e) => setPrefs({ ...prefs, area: e.target.value })} />
              <input className="hs-input" placeholder="Preferred colony (optional)" value={prefs.colony} onChange={(e) => setPrefs({ ...prefs, colony: e.target.value })} />
            </div>
            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }} onClick={() => finishAuth("tenant")}>Start browsing homes</button>
          </>
        )}

        {step === "verify" && (
          <>
            <div className="hs-label" style={{ marginBottom: 10 }}>Upload documents for landlord verification</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="hs-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 10, borderStyle: "dashed", cursor: "pointer" }}>
                <Upload size={16} color="var(--indigo)" /> <span style={{ fontSize: 13 }}>Identity proof (Aadhaar / PAN)</span>
              </div>
              <div className="hs-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 10, borderStyle: "dashed", cursor: "pointer" }}>
                <Upload size={16} color="var(--indigo)" /> <span style={{ fontSize: 13 }}>Property ownership proof</span>
              </div>
            </div>
            <p style={{ fontSize: 11.5, color: "var(--ink-soft)", marginTop: 10 }}>Documents are reviewed within 24 hours. You can list properties in the meantime — they'll show an "Under verification" tag until approved.</p>
            <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 6 }} onClick={() => finishAuth("landlord")}>Go to landlord dashboard</button>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* TENANT DASHBOARD                                                       */
/* ---------------------------------------------------------------------- */

function TenantDashboard({ userName, applications, findListing, favorites, recentlyViewed, openProperty, toggleFavorite, goto, complaints }) {
  const [tab, setTab] = useState("applications");

  const statusColor = (s) => (s === "Accepted" ? "var(--success)" : s === "Rejected" ? "var(--danger)" : "var(--saffron-deep)");
  const steps = ["Applied", "Under review", "Accepted"];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "26px 20px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <div className="hs-serif" style={{ fontSize: 24, fontWeight: 700 }}>Welcome back, {userName.split(" ")[0]}</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-soft)", display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}><BadgeCheck size={14} color="var(--success)" /> Identity verified</div>
        </div>
        <div className="hs-card" style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <Bell size={16} color="var(--saffron)" />
          <div style={{ fontSize: 12.5 }}>Next rent due <b>10 Jul 2026</b> for Premium PG with Gym Access</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {[["applications", "Applications"], ["favorites", "Favorites"], ["recent", "Recently viewed"], ["rent", "Rent & invoices"], ["complaints", "Complaints"]].map(([id, label]) => (
          <button key={id} className="hs-btn" style={{ background: tab === id ? "var(--indigo)" : "var(--paper-deep)", color: tab === id ? "white" : "var(--ink)" }} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "applications" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {applications.map((a) => {
            const l = findListing(a.propertyId);
            if (!l) return null;
            const idx = steps.indexOf(a.status) >= 0 ? steps.indexOf(a.status) : (a.status === "Rejected" ? 1 : 0);
            return (
              <div key={a.id} className="hs-card" style={{ padding: 16, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{l.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>{l.area}, {l.city} · Applied {a.date}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    {(a.status === "Rejected" ? ["Applied", "Rejected"] : steps).map((s, i) => (
                      <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: i <= idx ? statusColor(a.status) : "var(--line)" }} />
                        <span style={{ fontSize: 11, color: i <= idx ? "var(--ink)" : "var(--ink-soft)" }}>{s}</span>
                        {i < (a.status === "Rejected" ? 1 : steps.length - 1) && <span style={{ width: 16, height: 1, background: "var(--line)" }} />}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                  <span className="hs-tag" style={{ background: "var(--paper-deep)", color: statusColor(a.status) }}>{a.status}</span>
                  {a.status === "Accepted" && <button className="hs-btn hs-btn-primary" onClick={() => goto("payments")}><CreditCard size={14} /> Proceed to payment</button>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "favorites" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 16 }}>
          {favorites.length === 0 && <div className="hs-card" style={{ padding: 20, color: "var(--ink-soft)" }}>No favorites yet — tap the heart icon on any listing to save it here.</div>}
          {favorites.map((id) => {
            const l = findListing(id);
            if (!l) return null;
            return <PropertyCard key={id} listing={l} onView={openProperty} onFavorite={toggleFavorite} isFavorite={true} />;
          })}
        </div>
      )}

      {tab === "recent" && (
        <div className="hs-scrollx">
          {recentlyViewed.map((id) => {
            const l = findListing(id);
            if (!l) return null;
            return <div key={id} style={{ minWidth: 240 }}><PropertyCard listing={l} onView={openProperty} onFavorite={toggleFavorite} isFavorite={favorites.includes(id)} /></div>;
          })}
        </div>
      )}

      {tab === "rent" && (
        <div className="hs-card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--paper-deep)" }}>
                {["Month", "Property", "Amount", "Status", "Invoice"].map((h) => <th key={h} style={{ textAlign: "left", padding: 12 }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[["Jun 2026", "Premium PG with Gym Access", "₹13,500", "Paid"], ["May 2026", "Premium PG with Gym Access", "₹13,500", "Paid"], ["Apr 2026", "Premium PG with Gym Access", "₹13,500", "Paid"]].map((r, i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--line)" }}>
                  {r.map((c, j) => <td key={j} style={{ padding: 12 }}>{c}</td>)}
                  <td style={{ padding: 12 }}><button className="hs-btn hs-btn-ghost" style={{ padding: "4px 8px" }}><Download size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "complaints" && (
        <div>
          {complaints.map((c) => (
            <div key={c.id} className="hs-card" style={{ padding: 14, marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{c.category}</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>Ticket {c.id} · Filed {c.date}</div>
              </div>
              <span className="hs-tag" style={{ background: "var(--paper-deep)", color: "var(--saffron-deep)" }}>{c.status}</span>
            </div>
          ))}
          <button className="hs-btn hs-btn-dark" onClick={() => goto("support")}><LifeBuoy size={15} /> File a new complaint</button>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* LANDLORD DASHBOARD                                                     */
/* ---------------------------------------------------------------------- */

function LandlordDashboard({ applicants, setApplicants, findListing, leads, goto, notify }) {
  const myListings = [LISTINGS[4], LISTINGS[1], LISTINGS[7]];

  const decide = (id, status) => {
    setApplicants((apps) => apps.map((a) => (a.id === id ? { ...a, status } : a)));
    notify(`Applicant ${status.toLowerCase()}. They've been notified.`);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "26px 20px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <div className="hs-serif" style={{ fontSize: 24, fontWeight: 700 }}>Landlord dashboard</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 4 }}><Stamp label="Verified landlord" /></div>
        </div>
        <button className="hs-btn hs-btn-primary" onClick={() => goto("addProperty")}><PlusCircle size={16} /> Add new property</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px,1fr))", gap: 14, marginBottom: 24 }}>
        {[["3", "Active listings"], ["7", "Total applicants"], ["82%", "Occupancy rate"], [String(leads.length), "New leads"]].map(([n, l]) => (
          <div key={l} className="hs-card" style={{ padding: 16 }}>
            <div className="hs-mono" style={{ fontSize: 22, fontWeight: 600, color: "var(--indigo)" }}>{n}</div>
            <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="hs-card" style={{ padding: 14, marginBottom: 22, display: "flex", gap: 10, alignItems: "flex-start", background: "#FDF2DE", borderColor: "var(--saffron)" }}>
        <AlertTriangle size={18} color="var(--saffron-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13 }}>
          <b>Possible duplicate detected:</b> "2BHK Family Flat near Metro" looks 95% similar to a listing you posted 3 days ago in the same colony.
          <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
            <button className="hs-btn hs-btn-outline" style={{ padding: "6px 12px", fontSize: 12 }}>Merge listings</button>
            <button className="hs-btn hs-btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }}>Keep both</button>
          </div>
        </div>
      </div>

      <SectionTitle title="My listings" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: 16, marginBottom: 30 }}>
        {myListings.map((l) => (
          <div key={l.id} className="hs-card" style={{ padding: 14 }}>
            <div className="hs-photo-slot" style={{ height: 90, background: GRADIENTS[l.type], marginBottom: 10 }}><Camera size={18} color="rgba(255,255,255,0.85)" /></div>
            <div style={{ fontWeight: 700, fontSize: 13.5 }}>{l.title}</div>
            <div style={{ fontSize: 11.5, color: "var(--ink-soft)", marginBottom: 8 }}>{l.area}, {l.city}</div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="hs-btn hs-btn-outline" style={{ fontSize: 11.5, padding: "6px 10px", flex: 1, justifyContent: "center" }}>Edit</button>
              <button className="hs-btn hs-btn-ghost" style={{ fontSize: 11.5, padding: "6px 10px", flex: 1, justifyContent: "center" }}>Pause</button>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle title="Applicants for Premium PG with Gym Access" />
      <div className="hs-card" style={{ padding: 0, overflow: "hidden", marginBottom: 30 }}>
        {applicants.map((a) => (
          <div key={a.id} style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--line)", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5, display: "flex", alignItems: "center", gap: 6 }}>
                {a.name} {a.verified ? <BadgeCheck size={13} color="var(--success)" /> : <span style={{ fontSize: 10.5, color: "var(--ink-soft)" }}>(unverified)</span>}
              </div>
              <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>Applied {a.date}</div>
            </div>
            {a.status === "Pending" ? (
              <div style={{ display: "flex", gap: 8 }}>
                <button className="hs-btn hs-btn-primary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => decide(a.id, "Accepted")}><CheckCircle2 size={13} /> Accept</button>
                <button className="hs-btn hs-btn-danger" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => decide(a.id, "Rejected")}><XCircle size={13} /> Reject</button>
              </div>
            ) : (
              <span className="hs-tag" style={{ background: "var(--paper-deep)", color: a.status === "Accepted" ? "var(--success)" : "var(--danger)" }}>{a.status}</span>
            )}
          </div>
        ))}
      </div>

      <SectionTitle title="Leads from the homepage" sub="People who asked for a call back to list a property." />
      <div className="hs-card" style={{ padding: 0, overflow: "hidden" }}>
        {leads.map((l, i) => (
          <div key={i} style={{ padding: 14, display: "flex", justifyContent: "space-between", borderBottom: i < leads.length - 1 ? "1px solid var(--line)" : "none" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13.5 }}>{l.name}</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>{l.phone} · {l.type} · {l.date}</div>
            </div>
            <button className="hs-btn hs-btn-outline" style={{ fontSize: 12, padding: "6px 10px" }}><Phone size={13} /> Call</button>
          </div>
        ))}
        {leads.length === 0 && <div style={{ padding: 16, color: "var(--ink-soft)", fontSize: 13 }}>No leads yet.</div>}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ADD PROPERTY PAGE                                                      */
/* ---------------------------------------------------------------------- */

function AddPropertyPage({ goto, notify }) {
  const [form, setForm] = useState({
    title: "", type: "PG", occupant: "Bachelor", furnished: "Furnished", city: "Delhi", area: "", colony: "", address: "",
    rent: "", deposit: "", maintenance: "", negotiable: false, facilities: [], watermark: true, availableFrom: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setForm({ ...form, [k]: v });
  const toggleFacility = (f) => set("facilities", form.facilities.includes(f) ? form.facilities.filter((x) => x !== f) : [...form.facilities, f]);

  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    notify("Your listing is live! Our team will verify it within 24 hours.");
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="For landlords" title="List a new property" sub="More detail here means fewer back-and-forth messages once tenants start applying." />

      {submitted && (
        <div className="hs-card" style={{ padding: 16, marginBottom: 20, background: "#DCEEE6", borderColor: "var(--success)", display: "flex", gap: 10 }}>
          <CheckCircle2 size={18} color="var(--success)" />
          <div style={{ fontSize: 13.5 }}>Listing submitted and marked "Under verification". You'll be notified once it's approved and visible to tenants.
            <div style={{ marginTop: 8 }}><button className="hs-btn hs-btn-outline" onClick={() => goto("landlord")}>Go to my dashboard</button></div>
          </div>
        </div>
      )}

      <form onSubmit={submit} className="hs-card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Basic details</div>
          <div style={{ display: "grid", gap: 12 }}>
            <div><label className="hs-label">Listing title</label><input className="hs-input" placeholder="e.g. Sunny 2BHK near Andheri station" value={form.title} onChange={(e) => set("title", e.target.value)} required /></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label className="hs-label">Property type</label><select className="hs-select" value={form.type} onChange={(e) => set("type", e.target.value)}>{["PG", "Flat", "House", "Room"].map((o) => <option key={o}>{o}</option>)}</select></div>
              <div><label className="hs-label">Meant for</label><select className="hs-select" value={form.occupant} onChange={(e) => set("occupant", e.target.value)}>{["Bachelor", "Family", "Any"].map((o) => <option key={o}>{o}</option>)}</select></div>
            </div>
            <div><label className="hs-label">Furnishing</label><select className="hs-select" value={form.furnished} onChange={(e) => set("furnished", e.target.value)}>{["Furnished", "Semi-Furnished", "Unfurnished"].map((o) => <option key={o}>{o}</option>)}</select></div>
          </div>
        </div>

        <div className="hs-perf" />

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Location</div>
          <div style={{ display: "grid", gap: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label className="hs-label">City</label><select className="hs-select" value={form.city} onChange={(e) => set("city", e.target.value)}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
              <div><label className="hs-label">Area</label><input className="hs-input" placeholder="e.g. Kothrud" value={form.area} onChange={(e) => set("area", e.target.value)} /></div>
            </div>
            <div><label className="hs-label">Colony / society</label><input className="hs-input" placeholder="e.g. Near Paud Road" value={form.colony} onChange={(e) => set("colony", e.target.value)} /></div>
            <div><label className="hs-label">Full address (kept private until you accept an application)</label><textarea className="hs-input" rows={2} value={form.address} onChange={(e) => set("address", e.target.value)} /></div>
          </div>
        </div>

        <div className="hs-perf" />

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Pricing</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
            <div><label className="hs-label">Rent (₹/month)</label><input className="hs-input" type="number" value={form.rent} onChange={(e) => set("rent", e.target.value)} required /></div>
            <div><label className="hs-label">Deposit (₹)</label><input className="hs-input" type="number" value={form.deposit} onChange={(e) => set("deposit", e.target.value)} /></div>
            <div><label className="hs-label">Maintenance (₹/month)</label><input className="hs-input" type="number" value={form.maintenance} onChange={(e) => set("maintenance", e.target.value)} /></div>
          </div>
          <label className="hs-checkbox-row"><input type="checkbox" checked={form.negotiable} onChange={(e) => set("negotiable", e.target.checked)} /> Rent is negotiable</label>
        </div>

        <div className="hs-perf" />

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Facilities</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
            {Object.keys(FACILITY_META).map((f) => (
              <label key={f} className="hs-checkbox-row"><input type="checkbox" checked={form.facilities.includes(f)} onChange={() => toggleFacility(f)} /> {FACILITY_META[f].label}</label>
            ))}
          </div>
        </div>

        <div className="hs-perf" />

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Photos & videos</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="hs-card" style={{ borderStyle: "dashed", padding: 20, textAlign: "center", cursor: "pointer" }}>
                <Upload size={18} color="var(--indigo)" style={{ marginBottom: 6 }} />
                <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>Upload photo</div>
              </div>
            ))}
          </div>
          <label className="hs-checkbox-row" style={{ marginTop: 10 }}>
            <input type="checkbox" checked={form.watermark} onChange={(e) => set("watermark", e.target.checked)} /> Add a "Homesathi" watermark to protect my photos and videos from reuse
          </label>
        </div>

        <div className="hs-perf" />

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Verification & availability</div>
          <div className="hs-card" style={{ borderStyle: "dashed", padding: 16, display: "flex", alignItems: "center", gap: 10, marginBottom: 12, cursor: "pointer" }}>
            <Upload size={16} color="var(--indigo)" /> <span style={{ fontSize: 13 }}>Upload property ownership / rent-out authorization proof</span>
          </div>
          <div><label className="hs-label">Available from</label><input type="date" className="hs-input" value={form.availableFrom} onChange={(e) => set("availableFrom", e.target.value)} /></div>
        </div>

        <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} type="submit">Submit listing for verification</button>
      </form>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* PAYMENTS PAGE                                                          */
/* ---------------------------------------------------------------------- */

function PaymentsPage({ listing, goto, notify }) {
  const l = listing || LISTINGS[4];
  const [method, setMethod] = useState("upi");
  const agreementFee = 499;
  const total = l.price + l.deposit + agreementFee;

  const pay = () => {
    notify("Payment successful! Generating your rent agreement…");
    goto("agreement");
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Checkout" title="Complete your payment" />
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 24 }}>
        <div className="hs-card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Choose a payment method</div>
          {[["upi", "UPI", "Pay using any UPI app (GPay, PhonePe, Paytm)"], ["card", "Debit / Credit card", "Visa, Mastercard, RuPay accepted"], ["netbanking", "Net banking", "All major Indian banks supported"]].map(([id, label, sub]) => (
            <div key={id} className={`hs-radio-tile ${method === id ? "active" : ""}`} style={{ marginBottom: 10, flexDirection: "column", alignItems: "flex-start", gap: 2 }} onClick={() => setMethod(id)}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><CreditCard size={16} /> {label}</div>
              <div style={{ fontSize: 11.5, fontWeight: 400, color: "var(--ink-soft)" }}>{sub}</div>
            </div>
          ))}
          {method === "upi" && <input className="hs-input" placeholder="yourname@upi" style={{ marginTop: 6 }} />}
          {method === "card" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 6 }}>
              <input className="hs-input" placeholder="Card number" style={{ gridColumn: "span 2" }} />
              <input className="hs-input" placeholder="MM/YY" />
              <input className="hs-input" placeholder="CVV" />
            </div>
          )}
          {method === "netbanking" && (
            <select className="hs-select" style={{ marginTop: 6 }}>{["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank", "Punjab National Bank"].map((b) => <option key={b}>{b}</option>)}</select>
          )}
          <button className="hs-btn hs-btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 18 }} onClick={pay}>Pay ₹{total.toLocaleString("en-IN")}</button>
          <div style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 8, display: "flex", gap: 5, alignItems: "center" }}><ShieldCheck size={12} /> Payments are encrypted and held in escrow until move-in is confirmed.</div>
        </div>

        <div>
          <div className="hs-card" style={{ padding: 18, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 10 }}>Booking summary</div>
            <div style={{ fontSize: 13.5, marginBottom: 10 }}>{l.title}<br /><span style={{ color: "var(--ink-soft)", fontSize: 12 }}>{l.area}, {l.city}</span></div>
            {[["First month's rent", l.price], ["Security deposit", l.deposit], ["Agreement processing fee", agreementFee]].map(([label, amt]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderTop: "1px dashed var(--line)" }}>
                <span style={{ color: "var(--ink-soft)" }}>{label}</span><span className="hs-mono">₹{amt.toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, paddingTop: 10, borderTop: "1px solid var(--line)", marginTop: 6 }}>
              <span>Total</span><span className="hs-mono">₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="hs-card" style={{ padding: 18 }}>
            <div style={{ fontWeight: 700, marginBottom: 10 }}>Refund policy</div>
            <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
              <tbody>
                {REFUND_SLABS.map((s) => (
                  <tr key={s.range} style={{ borderTop: "1px solid var(--line)" }}>
                    <td style={{ padding: "6px 0", color: "var(--ink-soft)" }}>{s.range}</td>
                    <td style={{ padding: "6px 0", textAlign: "right", fontWeight: 700 }}>{s.pct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 8 }}>Refunds apply to the deposit if you move out early and file a review explaining the reason.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* AGREEMENT PDF PREVIEW                                                  */
/* ---------------------------------------------------------------------- */

function AgreementPage({ listing, goto, notify }) {
  const l = listing || LISTINGS[4];
  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Auto-generated" title="Your rent agreement" sub="This is a legally structured agreement generated automatically once your application was accepted and payment cleared." />
      <div className="hs-card" style={{ padding: 32, fontFamily: "'IBM Plex Mono', monospace", fontSize: 12.5, lineHeight: 1.8 }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div className="hs-serif" style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Fraunces', serif" }}>HOMESATHI RENT AGREEMENT</div>
          <div style={{ color: "var(--ink-soft)" }}>Agreement No. HS-AG-{l.id}0492 &nbsp;·&nbsp; Generated 6 Jul 2026</div>
        </div>
        <div className="hs-perf" style={{ margin: "16px 0" }} />
        <p><b>Landlord:</b> {l.landlord.name}</p>
        <p><b>Tenant:</b> Aditi Sharma</p>
        <p><b>Property address:</b> {l.title}, {l.area}, {l.colony}, {l.city}</p>
        <p><b>Tenancy period:</b> 06 Jul 2026 to 05 Jul 2027 (11 months)</p>
        <p><b>Monthly rent:</b> ₹{l.price.toLocaleString("en-IN")} &nbsp; <b>Security deposit:</b> ₹{l.deposit.toLocaleString("en-IN")}</p>
        <div className="hs-perf" style={{ margin: "16px 0" }} />
        <p style={{ fontWeight: 700 }}>Key terms:</p>
        <ul style={{ paddingLeft: 18 }}>
          <li>Rent is due on the 5th of every month via the Homesathi payment gateway.</li>
          <li>Either party must give 30 days' written notice before ending the tenancy.</li>
          <li>The tenant is responsible for minor repairs; structural repairs are the landlord's responsibility.</li>
          <li>Deposit refunds follow Homesathi's stay-based refund policy shown at checkout.</li>
          <li>Subletting is not permitted without the landlord's written consent.</li>
        </ul>
        <div className="hs-perf" style={{ margin: "16px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
          <div>_____________________<br />Landlord signature</div>
          <div>_____________________<br />Tenant signature</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
        <button className="hs-btn hs-btn-primary" onClick={() => notify("Agreement.pdf downloaded.")}><Download size={15} /> Download PDF</button>
        <button className="hs-btn hs-btn-outline" onClick={() => goto("tenant")}>Go to dashboard</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* REVIEWS PAGE                                                           */
/* ---------------------------------------------------------------------- */

function ReviewsPage() {
  const [rating, setRating] = useState(0);
  const [wantsRefund, setWantsRefund] = useState(false);
  const [daysStayed, setDaysStayed] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const estimateRefund = (days) => {
    const d = Number(days);
    if (!d) return null;
    if (d <= 7) return "90%";
    if (d <= 15) return "75%";
    if (d <= 30) return "50%";
    if (d <= 60) return "25%";
    return "0% (deposit rules apply separately)";
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Community trust" title="Reviews & ratings" sub="Reviews help future tenants and keep landlords accountable. If your stay didn't go well, you can also request a partial refund here." />

      <div className="hs-card" style={{ padding: 20, marginBottom: 30 }}>
        {submitted ? (
          <div style={{ display: "flex", gap: 10 }}>
            <CheckCircle2 size={20} color="var(--success)" />
            <div>
              <div style={{ fontWeight: 700 }}>Review submitted</div>
              <div style={{ fontSize: 13, color: "var(--ink-soft)" }}>Thanks for the feedback. {wantsRefund && `Your estimated refund is ${estimateRefund(daysStayed)} of your remaining deposit — our team will confirm within 2 business days.`}</div>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>Write a review</div>
            <label className="hs-label">Property</label>
            <select className="hs-select" style={{ marginBottom: 12 }}>{LISTINGS.map((l) => <option key={l.id}>{l.title}</option>)}</select>
            <label className="hs-label">Your rating</label>
            <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={22} fill={n <= rating ? "#E8940C" : "none"} color="#E8940C" style={{ cursor: "pointer" }} onClick={() => setRating(n)} />
              ))}
            </div>
            <label className="hs-label">Your experience</label>
            <textarea className="hs-input" rows={4} placeholder="What went well, and what could be better?" style={{ marginBottom: 12 }} />
            <label className="hs-checkbox-row"><input type="checkbox" checked={wantsRefund} onChange={(e) => setWantsRefund(e.target.checked)} /> I moved out early and would like to request a partial refund</label>
            {wantsRefund && (
              <div style={{ marginTop: 10, padding: 12, background: "var(--paper-deep)", borderRadius: 4 }}>
                <label className="hs-label">Number of days stayed in this tenancy period</label>
                <input className="hs-input" type="number" value={daysStayed} onChange={(e) => setDaysStayed(e.target.value)} />
                {daysStayed && <div style={{ fontSize: 12.5, marginTop: 8 }}>Estimated refund: <b>{estimateRefund(daysStayed)}</b> of your remaining deposit</div>}
              </div>
            )}
            <button className="hs-btn hs-btn-primary" style={{ marginTop: 14, justifyContent: "center" }} type="submit">Submit review</button>
          </form>
        )}
      </div>

      <SectionTitle title="Recent reviews" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {SAMPLE_REVIEWS.map((r) => (
          <div key={r.id} className="hs-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 700 }}>{r.name}</div>
              <StarRating value={r.rating} />
            </div>
            <div style={{ fontSize: 11.5, color: "var(--ink-soft)", margin: "2px 0 8px" }}>{r.property}</div>
            <p style={{ fontSize: 13.5, color: "var(--ink-soft)", margin: 0, lineHeight: 1.6 }}>"{r.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* SUPPORT / COMPLAINTS PAGE                                              */
/* ---------------------------------------------------------------------- */

function SupportPage({ complaints, setComplaints, notify }) {
  const [form, setForm] = useState({ category: "Payment issue", property: "", description: "" });

  const submit = (e) => {
    e.preventDefault();
    const id = "HC-" + (1000 + complaints.length + Math.floor(Math.random() * 40));
    setComplaints([{ id, category: form.category, status: "Received", date: "Today" }, ...complaints]);
    setForm({ category: "Payment issue", property: "", description: "" });
    notify(`Complaint filed. Ticket ${id} created.`);
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="We're here to help" title="Support & complaints" />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14, marginBottom: 30 }}>
        {[
          [MessageCircle, "WhatsApp chat", "Fastest response, usually under 10 minutes", "var(--success)"],
          [Phone, "Call support", "1800-XXX-4357, 9 AM – 9 PM daily", "var(--indigo)"],
          [Mail, "Email us", "help@homesathi.example", "var(--saffron-deep)"],
          [AlertTriangle, "Emergency issue", "Safety concern at a property right now", "var(--danger)"],
        ].map(([Icon, title, sub, color], i) => (
          <div key={i} className="hs-card" style={{ padding: 16 }}>
            <Icon size={20} color={color} />
            <div style={{ fontWeight: 700, marginTop: 8, fontSize: 13.5 }}>{title}</div>
            <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{sub}</div>
          </div>
        ))}
      </div>
      <div className="hs-card" style={{ padding: 12, marginBottom: 30, fontSize: 12, color: "var(--ink-soft)", display: "flex", gap: 8 }}>
        <Info size={14} style={{ flexShrink: 0, marginTop: 1 }} /> For safety emergencies, please contact local authorities on 112 first, then let us know so we can act on your account.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <form onSubmit={submit} className="hs-card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>File a complaint</div>
          <label className="hs-label">Category</label>
          <select className="hs-select" style={{ marginBottom: 12 }} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {["Payment issue", "Property condition", "Landlord/tenant behaviour", "Fraud or scam", "Other"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <label className="hs-label">Related property (optional)</label>
          <select className="hs-select" style={{ marginBottom: 12 }} value={form.property} onChange={(e) => setForm({ ...form, property: e.target.value })}>
            <option value="">Not sure / not applicable</option>
            {LISTINGS.map((l) => <option key={l.id}>{l.title}</option>)}
          </select>
          <label className="hs-label">Describe the issue</label>
          <textarea className="hs-input" rows={4} style={{ marginBottom: 12 }} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <div className="hs-card" style={{ borderStyle: "dashed", padding: 12, display: "flex", alignItems: "center", gap: 8, marginBottom: 12, cursor: "pointer" }}>
            <Upload size={15} color="var(--indigo)" /> <span style={{ fontSize: 12.5 }}>Attach evidence (photo/screenshot)</span>
          </div>
          <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} type="submit">Submit complaint</button>
        </form>

        <div>
          <div style={{ fontWeight: 700, marginBottom: 12 }}>Your tickets</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {complaints.map((c) => (
              <div key={c.id} className="hs-card" style={{ padding: 14, display: "flex", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5 }}>{c.category}</div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-soft)" }}>Ticket {c.id} · {c.date}</div>
                </div>
                <span className="hs-tag" style={{ background: "var(--paper-deep)", color: "var(--saffron-deep)" }}>{c.status}</span>
              </div>
            ))}
            {complaints.length === 0 && <div style={{ color: "var(--ink-soft)", fontSize: 13 }}>No tickets filed yet.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* ABOUT / CONTACT / FAQ                                                  */
/* ---------------------------------------------------------------------- */

function AboutPage() {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Our story" title="Renting a home in India shouldn't feel like a gamble" sub="Homesathi was built after one too many stories of double brokerage, fake photos, and deposits that never came back." />
      <p style={{ color: "var(--ink-soft)", lineHeight: 1.7, maxWidth: 680 }}>
        We started Homesathi to remove the two things tenants and landlords both dislike most about renting in India: unnecessary middlemen and a total lack of paperwork. Every listing on the platform is checked against a property proof document, every tenant can build a verified profile once and reuse it everywhere, and every accepted application ends with a real rent agreement — not a WhatsApp forward and a handshake.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, margin: "30px 0" }}>
        {[["Transparency", "Every fee is shown upfront — no surprise brokerage."], ["Trust", "Verified badges mean an actual document was checked, not a tickbox."], ["Affordability", "No listing fees for landlords, no browsing fees for tenants."], ["Convenience", "Apply, chat, pay and sign — all from one dashboard."]].map(([t, d]) => (
          <div key={t} className="hs-card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{t}</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-soft)", lineHeight: 1.5 }}>{d}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
        {[["12,400+", "Verified listings"], ["48", "Cities"], ["1.1L+", "Tenants housed"], ["2019", "Founded"]].map(([n, l]) => (
          <div key={l}><div className="hs-mono" style={{ fontSize: 22, color: "var(--indigo)" }}>{n}</div><div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{l}</div></div>
        ))}
      </div>
    </div>
  );
}

function ContactPage({ notify }) {
  const [sent, setSent] = useState(false);
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Reach us" title="Get in touch" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <form className="hs-card" style={{ padding: 20 }} onSubmit={(e) => { e.preventDefault(); setSent(true); notify("Message sent — we'll reply within one business day."); }}>
          <label className="hs-label">Name</label>
          <input className="hs-input" style={{ marginBottom: 12 }} required />
          <label className="hs-label">Mobile or email</label>
          <input className="hs-input" style={{ marginBottom: 12 }} required />
          <label className="hs-label">Subject</label>
          <input className="hs-input" style={{ marginBottom: 12 }} />
          <label className="hs-label">Message</label>
          <textarea className="hs-input" rows={4} style={{ marginBottom: 12 }} required />
          <button className="hs-btn hs-btn-primary" style={{ justifyContent: "center" }} type="submit">Send message</button>
          {sent && <div style={{ fontSize: 12.5, color: "var(--success)", marginTop: 10 }}>✓ Sent successfully.</div>}
        </form>
        <div>
          <div className="hs-card" style={{ padding: 20, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 10 }}>Registered office</div>
            <div style={{ fontSize: 13.5, color: "var(--ink-soft)", lineHeight: 1.7 }}>
              Homesathi Rentals Pvt. Ltd.<br />4th Floor, Cyber Hub Tower B<br />DLF Cyber City, Gurugram, Haryana 122002
            </div>
          </div>
          <div className="hs-card" style={{ padding: 20, marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 8 }}><Phone size={15} color="var(--indigo)" /> 1800-XXX-4357</div>
            <div style={{ display: "flex", gap: 8 }}><Mail size={15} color="var(--indigo)" /> help@homesathi.example</div>
          </div>
          <div className="hs-card" style={{ height: 140, position: "relative", overflow: "hidden", background: "var(--paper-deep)" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
            <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}><MapPin size={22} color="var(--stamp)" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqPage() {
  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "26px 20px 70px" }}>
      <SectionTitle eyebrow="Good to know" title="Frequently asked questions" />
      <Accordion items={FAQS} />
    </div>
  );
}

import {
  type LucideIcon,
  Factory,
  Cog,
  ShieldCheck,
  Truck,
  Users,
  Headphones,
  Car,
  Fuel,
  Building2,
  Zap,
  FlaskConical,
  Wheat,
  Droplets,
  BrickWall,
  CheckCircle2,
  Target,
  Handshake,
  Lightbulb,
  HeartHandshake,
  Gauge,
} from "lucide-react";
export const images = {
  hero: "https://images.unsplash.com/photo-1654703680126-7cbf0f11a40b?auto=format&fit=crop&w=2000&q=80",
  intro:
    "https://images.unsplash.com/photo-1748348389780-3eb3ce44ac65?auto=format&fit=crop&w=1000&q=80",
  workshop:
    "https://images.unsplash.com/photo-1741437137271-b0cc001ea10c?auto=format&fit=crop&w=1200&q=80",
};
export type IconItem = { title: string; description?: string; icon: LucideIcon };
export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products / Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Projects", href: "#projects" },
  { label: "Quality", href: "#quality-detail" },
  { label: "Clients", href: "#clients" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact-form" },
];
// Placeholder social paths; replace these with verified company profiles at launch.
export const socialLinks = {
  linkedin: "https://www.linkedin.com/company/ujjawal-engineering",
  instagram: "https://www.instagram.com/ujjawalengineering",
  facebook: "https://www.facebook.com/ujjawalengineering",
};
export const stats = [
  { value: 18, suffix: "+", label: "Years of Experience" },
  { value: 1200, suffix: "+", label: "Projects Completed" },
  { value: 180, suffix: "+", label: "Happy Clients" },
  { value: 24, suffix: "", label: "Cities Served" },
];
export const services: IconItem[] = [
  {
    title: "Precision Fabrication",
    description:
      "Engineered structural assemblies and custom-fabricated components built to exacting tolerances.",
    icon: Factory,
  },
  {
    title: "CNC Machining",
    description:
      "Consistent, repeatable machining for critical parts across prototypes and production runs.",
    icon: Cog,
  },
  {
    title: "Industrial Components",
    description:
      "Robust wear parts, tooling and assemblies designed for demanding plant environments.",
    icon: Gauge,
  },
  {
    title: "Turnkey Engineering",
    description:
      "From drawing to dispatch, one accountable team for your complete engineering requirement.",
    icon: Handshake,
  },
];
export const industries: IconItem[] = [
  { title: "Automobile", icon: Car },
  { title: "Oil & Gas", icon: Fuel },
  { title: "Construction", icon: Building2 },
  { title: "Power", icon: Zap },
  { title: "Pharma", icon: FlaskConical },
  { title: "Agriculture", icon: Wheat },
  { title: "Water Treatment", icon: Droplets },
  { title: "Cement", icon: BrickWall },
];
export const strengths: IconItem[] = [
  {
    title: "Quality Assurance",
    description: "Documented checks at every stage keep your parts right the first time.",
    icon: ShieldCheck,
  },
  {
    title: "On-Time Delivery",
    description: "Disciplined planning and transparent updates keep production moving.",
    icon: Truck,
  },
  {
    title: "Experienced Team",
    description:
      "Practical engineering expertise that turns complex drawings into dependable outcomes.",
    icon: Users,
  },
  {
    title: "After-Sales Support",
    description: "Responsive technical support long after your order leaves our facility.",
    icon: Headphones,
  },
];
export const values: IconItem[] = [
  { title: "Integrity", icon: ShieldCheck },
  { title: "Precision", icon: Target },
  { title: "Ownership", icon: Handshake },
  { title: "Continuous Improvement", icon: Lightbulb },
  { title: "Respect", icon: HeartHandshake },
  { title: "Safety First", icon: CheckCircle2 },
];
export type DetailedService = {
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  specs: string[];
};
export const detailedServices: DetailedService[] = [
  {
    title: "Precision Fabrication",
    description:
      "Structural frames, skids and custom assemblies fabricated to your drawings, with controlled welding and finishing for dependable plant-floor performance.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    specs: [
      "MS, SS 304/316 and aluminium",
      "Dimensional tolerance ±1.5 mm",
      "Assemblies up to 4,000 kg",
      "Typical lead time: 3–5 weeks",
    ],
  },
  {
    title: "CNC Turning & Milling",
    description:
      "High-repeatability turned and milled parts for critical applications, supported by inspection reports and production traceability.",
    image:
      "https://images.unsplash.com/photo-1711418235199-171c8ecb9d12?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "CNC machine cutting metal in a factory",
    specs: [
      "EN8, EN19, SS and engineering plastics",
      "Turning tolerance up to ±0.02 mm",
      "Batch sizes from 1 to 5,000 parts",
      "Typical lead time: 2–4 weeks",
    ],
  },
  {
    title: "Industrial Wear Components",
    description:
      "Long-life liners, shafts, bushings and wear plates engineered to reduce downtime in abrasive and high-load environments.",
    image:
      "https://images.unsplash.com/photo-1738162837438-92ff852619a1?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laser cutting machine processing a metal sheet",
    specs: [
      "AR plate, EN24, SS and bronze",
      "Surface finish up to Ra 1.6 μm",
      "Components up to 2,500 mm",
      "Typical lead time: 3–6 weeks",
    ],
  },
  {
    title: "Tooling & Fixtures",
    description:
      "Production tooling, inspection gauges and assembly fixtures that improve repeatability, operator safety and changeover times.",
    image:
      "https://images.unsplash.com/photo-1676646693434-8ee684e8ba49?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Industrial machine cutting metal for precision tooling",
    specs: [
      "Hardened tool steels and P20",
      "Gauge repeatability ±0.03 mm",
      "One-off and low-volume builds",
      "Typical lead time: 4–8 weeks",
    ],
  },
  {
    title: "Pressure & Process Assemblies",
    description:
      "Welded process modules and piping sub-assemblies prepared for efficient installation and documented quality control.",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
    specs: [
      "Carbon steel and SS 304/316L",
      "Hydro-tested to project pressure",
      "Modules up to 8 m in length",
      "Typical lead time: 4–7 weeks",
    ],
  },
  {
    title: "Turnkey Engineering Support",
    description:
      "A single accountable partner for reverse engineering, drawing development, manufacture, inspection and dispatch.",
    image:
      "https://images.unsplash.com/photo-1735020886196-bed638cc1809?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Industrial warehouse prepared for engineering dispatch",
    specs: [
      "2D/3D CAD and DFM support",
      "Prototype-to-production transitions",
      "BOM and traceability packs",
      "Milestone planning from 1 week",
    ],
  },
];
export type Project = {
  title: string;
  category: string;
  image: string;
  imageAlt?: string;
  challenge: string;
  solution: string;
  result: string;
};
export const projects: Project[] = [
  {
    title: "Automotive Line Transfer Skid",
    category: "Automotive",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
    challenge: "A tier-one supplier needed a compact skid for a high-speed line relocation.",
    solution: "Designed and fabricated a modular, alignment-ready frame with integrated guarding.",
    result: "Cut installation time by 30% and enabled a weekend changeover.",
  },
  {
    title: "Cement Mill Wear Package",
    category: "Cement",
    image:
      "https://images.unsplash.com/photo-1759159091682-3b98f4759367?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Close-up of industrial machinery with gears and dials",
    challenge: "Frequent liner failures were creating unplanned maintenance shutdowns.",
    solution: "Mapped wear zones and supplied profiled AR plate liners with matched fasteners.",
    result: "Extended service interval by 42% in the first operating cycle.",
  },
  {
    title: "Water Treatment Process Module",
    category: "Water Treatment",
    image:
      "https://images.unsplash.com/photo-1774789599304-cca1e1ffbb95?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Aerial view of a water treatment plant",
    challenge:
      "A municipal project needed repeatable stainless modules within a tight site schedule.",
    solution: "Built and pressure-tested pre-assembled SS pipe and support modules in Pune.",
    result: "Delivered 12 modules three days ahead of the commissioning plan.",
  },
  {
    title: "Hydraulic Manifold Batch",
    category: "Industrial",
    image:
      "https://images.unsplash.com/photo-1764114441097-6a475eca993d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Industrial lathe used for hydraulic metalworking",
    challenge: "Inconsistent outsourced machining was causing leaks on a hydraulic platform.",
    solution: "Standardised datum control and introduced 100% dimensional and thread inspection.",
    result: "Reduced rework from 8% to below 1% across 1,200 parts.",
  },
  {
    title: "Pharma Change-Part Tooling",
    category: "Pharma",
    image:
      "https://images.unsplash.com/photo-1740346125849-a0367efd9590?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Stainless steel process tanks in an industrial facility",
    challenge: "A packaging line needed hygienic change parts for a new bottle format.",
    solution: "Machined and passivated SS tooling with clear identification and spares.",
    result: "Improved format changeover consistency across three production shifts.",
  },
  {
    title: "Agri Equipment Chassis",
    category: "Agriculture",
    image:
      "https://images.unsplash.com/photo-1776771543561-bf6dd80bb12f?auto=format&fit=crop&w=1000&q=80",
    challenge: "A growing OEM required stronger chassis without increasing part count.",
    solution: "Re-engineered the welded assembly for stiffness, access and simplified fabrication.",
    result: "Lowered assembly hours by 18% while increasing frame rigidity.",
  },
];
export const certifications = ["ISO 9001:2015", "ISO 45001", "ISO 14001", "CE", "NDT / Inspection"];
export const qualitySteps = [
  {
    title: "Plan",
    description: "Review drawings, risks and inspection points before work begins.",
  },
  { title: "Build", description: "Control materials, weld parameters and process checkpoints." },
  {
    title: "Inspect",
    description: "Verify dimensions, finish and function against the agreed plan.",
  },
  {
    title: "Release",
    description: "Share traceability records and pack every order for safe transit.",
  },
];
export const clients = [
  "Apex Motion",
  "Bharat Process",
  "CoreBuild",
  "DynaVolt",
  "Evergreen Agri",
  "ForgeLine",
  "NexGen Pharma",
  "TruFlow Systems",
];
export const testimonials = [
  {
    name: "Rohan Mehta",
    company: "Apex Motion Systems",
    quote:
      "Ujjawal brought discipline to a difficult transfer project. Their team understood our constraints and delivered a solution our operators trust.",
    rating: 5,
  },
  {
    name: "Priya Kulkarni",
    company: "TruFlow Systems",
    quote:
      "The quality documentation is clear, timely and accurate. We have reduced incoming inspection effort significantly since moving this work to Ujjawal.",
    rating: 5,
  },
  {
    name: "Sanjay Nair",
    company: "Bharat Process Equipment",
    quote:
      "They behave like an extension of our engineering team. Fast answers, honest timelines and components that perform exactly as specified.",
    rating: 5,
  },
];
export const openings = [
  { title: "Production Engineer", location: "Pune, Maharashtra", type: "Full-time" },
  { title: "CNC Programmer", location: "Pune, Maharashtra", type: "Full-time" },
  { title: "Quality Inspector", location: "Pune, Maharashtra", type: "Full-time" },
];

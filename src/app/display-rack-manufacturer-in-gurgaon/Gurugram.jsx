"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShoppingCart, Layers, Store, Apple, Shirt, Footprints,
  Pill, Smartphone, Sparkles, Cake, Phone, MessageCircle,
  ChevronDown, Check, Ruler, Boxes, Package, Weight,
  Palette, MapPin, ArrowRight, ShieldCheck,
  MoveRight, MoveUpRight, User, Mail, MessageSquareText,
  Layers3, Building2, Truck, ClipboardCheck, LayoutGrid,
  Calculator, SlidersHorizontal, TrendingUp, Camera,
} from "lucide-react";

import Link from "next/link";
import Products from "@/components/Products";
import Popup from "@/components/Popup";

/* =====================================================
   CONTACT DETAILS
===================================================== */

const PHONE = "+918587901795";
const WHATSAPP = "918587901795";

/* =====================================================
   ANIMATIONS
===================================================== */

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

/* =====================================================
   RACK CATEGORIES (11)
===================================================== */

const RACK_TYPES = [
  {
    icon: ShoppingCart,
    title: "Supermarket Display Racks",
    short: "Practical shelving for packaged food, beverages and household items.",
    paras: [
      "A supermarket needs a practical shelving arrangement for packaged food, beverages, household essentials, personal care products and everyday merchandise.",
      "Supermarket display racks help divide products into separate categories and make better use of the available floor area.",
      "Depending on your store size, you can consider wall-mounted shelving, centre-aisle displays and specialised product stands. The number of shelves, their spacing and the rack dimensions should be planned according to the merchandise.",
      "These racks are suitable for supermarkets, departmental stores, mini-marts and organised grocery outlets.",
    ],
    cta: "Explore Supermarket Display Racks",
  },
  {
    icon: Layers,
    title: "Gondola Display Racks",
    short: "Single-sided and double-sided shelving for supermarket aisles.",
    paras: [
      "Gondola shelves are commonly used to display goods on one (single) and/or two (double) sides of a unit.",
      "Single sided gondolas are usually positioned against walls. Double sided gondolas are positioned in the centre of shopping passageways.",
      "Supermarkets can use gondola shelving to organise stock – helping customers to easily find items for purchase.",
      "When choosing gondola shelving consider the required height, depth of shelves and space available for shopping aisles – as well as the amount of stock to be stored.",
    ],
    cta: "Explore Gondola Display Racks",
  },
  {
    icon: Store,
    title: "Grocery Store and Kirana Shop Racks",
    short: "Space-efficient shelving for grocery businesses.",
    paras: [
      "Grocery shops often stock a large variety of products in a relatively small space. Packaged foods, snacks, beverages, household items and everyday essentials all need to be arranged properly.",
      "Grocery store display racks provide separate shelving sections for different product categories.",
      "For smaller shops, wall-mounted shelving can help free up floor space. Larger outlets may benefit from a combination of wall racks and freestanding units.",
    ],
    cta: "Explore Grocery Store Display Racks",
  },
  {
    icon: Building2,
    title: "Wall-Mounted Display Racks",
    short: "Make effective use of available wall space.",
    paras: [
      "Not every store has enough room for multiple freestanding display units. In such cases, wall-mounted racks can be a practical option.",
      "They use available wall space for product display and can be considered for grocery shops, mobile stores, pharmacies, stationery outlets and other retail businesses.",
      "When choosing wall display racks, check the wall dimensions, mounting requirements, shelf depth and intended product load.",
    ],
    cta: "Explore Wall Display Racks",
  },
  {
    icon: Apple,
    title: "Fruit and Vegetable Display Racks",
    short: "Practical arrangements for fresh produce.",
    paras: [
      "Fresh produce needs an arrangement that allows customers to see different varieties clearly and select products comfortably.",
      "Fruit and vegetable display racks are used in supermarkets, grocery stores and fresh produce outlets to keep different items organised.",
      "The rack configuration should be selected according to the type of produce, quantity, display area and cleaning requirements.",
    ],
    cta: "Explore Fruit and Vegetable Racks",
  },
  {
    icon: Shirt,
    title: "Garment and Clothing Display Racks",
    short: "Display solutions for garments and apparel showrooms.",
    paras: [
      "Clothing showrooms need display arrangements for Garment and Clothing that allow customers to browse different collections without overcrowding the store.",
      "Clothes can be displayed using various types of Garment Racks – for example, clothes hangers, circular and 4 way stands. The choice will depend on the area that is available for display.",
      "The rack layout should leave enough room for customers to browse while keeping the clothing collection organised.",
    ],
    cta: "Explore Garment Display Racks",
  },
  {
    icon: Footprints,
    title: "Footwear Display Racks",
    short: "Organised display systems for footwear retailers.",
    paras: [
      "Footwear retailers need a convenient way to display different shoe styles, sizes and collections.",
      "Footwear display racks help arrange shoes, sandals and slippers so customers can compare products more easily.",
      "The choice of rack depends on the number of products, display levels, available wall space and showroom layout.",
    ],
    cta: "Explore Footwear Display Racks",
  },
  {
    icon: Pill,
    title: "Pharmacy and Medical Store Racks",
    short: "Organised shelving for medicines and health products.",
    paras: [
      "Pharmacies sell a range of goods – for example drugs, health related and beauty products.",
      "Appropriate pharmacy shelving can be used to organise and assist in finding products.",
      "Display shelving for pharmacies needs to be chosen to match the size of products, and the amount of space both on walls and on the floor.",
    ],
    cta: "Explore Pharmacy Display Racks",
  },
  {
    icon: Smartphone,
    title: "Mobile and Electronics Display Racks",
    short: "Compact displays for phones, chargers and accessories.",
    paras: [
      "Mobile shops and electronics showrooms often need compact displays for phones, chargers, accessories and other electronic products.",
      "Ensure that products can be easily viewed and utilise space efficiently within your retail area.",
      "Think about the size of products together with how high up they should be displayed – and how many products you wish to display – when choosing which shelving system to use.",
    ],
    cta: "Explore Mobile and Electronics Display Racks",
  },
  {
    icon: Sparkles,
    title: "Cosmetics and Beauty Display Racks",
    short: "Organised presentation for makeup, skincare and personal care.",
    paras: [
      "Cosmetics stores carry a wide variety of products, from makeup and skincare to personal care essentials.",
      "Display units can be used to organise a range of beauty items – allowing shoppers to easily access various sections.",
      "Ensure that the unit (and product placement) is appropriate for the range of products you are selling.",
    ],
    cta: "Explore Cosmetics Display Racks",
  },
  {
    icon: Cake,
    title: "Bakery and Confectionery Display Racks",
    short: "Clear product visibility for bakeries and sweet shops.",
    paras: [
      "Bakeries and confectionery shops need display arrangements that allow customers to see the available products clearly.",
      "Bakery display racks can be considered for packaged bakery items, sweets and related merchandise. The selection should take account of product dimensions, hygiene requirements and suitable storage conditions.",
    ],
    cta: "Explore Bakery Display Racks",
  },
];

/* =====================================================
   CHOOSING THE RIGHT DISPLAY RACK
===================================================== */

const CHECKLIST = [
  {
    icon: Ruler,
    title: "Start With Store Measurements",
    paras: [
      "Measure the available floor area, wall dimensions and ceiling height. Also identify pillars, entrance areas, billing counters and other sections that may affect rack placement.",
      "For supermarkets, pay particular attention to the space between centre-aisle gondola units.",
    ],
  },
  {
    icon: Boxes,
    title: "Match Shelf Dimensions to Your Products",
    paras: [
      "The products you sell should determine the shelf depth and spacing. Smaller packaged items may require different arrangements from large grocery products or household essentials.",
    ],
  },
  {
    icon: Package,
    title: "Check Material and Finish",
    paras: [
      "Ask about the material, thickness, frame construction and surface finish. These details help you understand the rack being offered and compare different quotations.",
    ],
  },
  {
    icon: Weight,
    title: "Confirm the Load Capacity",
    paras: [
      "Check the specified load capacity of individual shelves and complete rack units. This is particularly important when the racks will hold heavier products.",
    ],
  },
  {
    icon: SlidersHorizontal,
    title: "Consider Adjustable Shelves",
    paras: [
      "If your store stocks products of different heights, adjustable shelves may make the display arrangement more practical. Confirm whether this feature is available in the selected rack model.",
    ],
  },
  {
    icon: TrendingUp,
    title: "Plan for Future Stock Changes",
    paras: [
      "Retail product ranges change over time. Consider whether your rack configuration can accommodate new product sizes or additional shelving when your business expands.",
    ],
  },
];

/* =====================================================
   GURGAON / GURUGRAM SERVICE AREAS
===================================================== */

const AREAS = [
  "DLF Phase 1",
  "DLF Phase 2",
  "DLF Phase 3",
  "DLF Phase 4",
  "DLF Phase 5",
  "Cyber City",
  "Udyog Vihar",
  "Golf Course Road",
  "Golf Course Extension Road",
  "Sohna Road",
  "MG Road",
  "Sector 14",
  "Sector 29",
  "Sector 56",
  "Sector 57",
  "New Gurgaon",
  "Dwarka Expressway areas",
];

/* =====================================================
   PRICE FACTORS
===================================================== */

const PRICE_FACTORS = [
  {
    icon: Ruler,
    title: "Rack Dimensions",
    text: "Height, width and depth influence the material requirements and overall construction.",
  },
  {
    icon: Package,
    title: "Material and Thickness",
    text: "The selected material and thickness affect the rack specifications and intended application.",
  },
  {
    icon: Layers,
    title: "Number of Shelves",
    text: "More shelves, different shelf depths and special arrangements can change the cost.",
  },
  {
    icon: Weight,
    title: "Load Capacity",
    text: "The required shelf load capacity influences the rack's structural specifications.",
  },
  {
    icon: Palette,
    title: "Surface Finish",
    text: "Available finishing options and colours may affect the final quotation.",
  },
  {
    icon: Boxes,
    title: "Quantity",
    text: "The number of units required for a single shop or complete retail project can influence the commercial offer.",
  },
  {
    icon: Truck,
    title: "Transportation",
    text: "Delivery charges depend on the destination and quantity of racks being transported.",
  },
];

/* =====================================================
   NEW STORE ENQUIRY - DETAILS TO KEEP READY
===================================================== */

const ENQUIRY_DETAILS = [
  { icon: Store, text: "Type of business or retail store." },
  { icon: LayoutGrid, text: "Rack categories required." },
  { icon: Boxes, text: "Approximate number of units." },
  { icon: Ruler, text: "Preferred dimensions and shelf arrangement." },
  { icon: Weight, text: "Product weight and storage requirements." },
  { icon: Camera, text: "Store layout or photographs, if available." },
  { icon: MapPin, text: "Delivery location and PIN code." },
];

/* =====================================================
   WHY ARYA INSULATION
===================================================== */

const BEFORE_ORDER = [
  "Which range(s) of display rack(s) – to suit your shop and goods;",
  "Height, width and depth (and number of shelves);",
  "What type of material is used along with its gauge – and the maximum weight which can be supported;",
  "Whether the selected size(s), colours and options can be produced;",
  "And how many items you require – along with cost and delivery (and fitting if required).",
];

/* =====================================================
   FAQS
===================================================== */

const FAQS = [
  {
    q: "Who is a display rack Manufacturer in Gurgaon?",
    a: "There are a number of Manufacturer Display Racks for use in supermarkets, grocery stores, pharmacies and clothing stores (amongst other places). Look at the products supplied by each company to identify which one best meets your requirements.",
  },
  {
    q: "What types of display racks are available for shops in Gurgaon?",
    a: "Common options include supermarket racks, gondola shelving, grocery display racks, wall-mounted racks, garment stands, footwear racks, pharmacy racks and specialised retail displays.",
  },
  {
    q: "What is the difference between Gurgaon and Gurugram?",
    a: "Both Gurgaon and Gurugram denote one city in Haryana. Both are also used when searching for information and advertising. Enquiries regarding display racks are also dealt with on this page for the Gurugram area.",
  },
  {
    q: "How much do supermarket display racks cost in Gurgaon?",
    a: "Price of display racks will vary according to size, type, number of shelves, weight and desired surface treatment. Please provide details so that we can provide you with a price for customised display racks.",
  },
  {
    q: "Which racks are suitable for supermarkets?",
    a: "Generally supermarkets use both single and double sided gondolas, along with wall mounted and dedicated display units. Again this will vary according to both the size of the supermarket and the products sold.",
  },
  {
    q: "Can I get display racks made according to my shop dimensions?",
    a: "Depending on the manufacturer, display racks can be made to fit specific requirements. Please provide details of your store (either dimensions and/or a plan) so that we can advise you on options which will fit.",
  },
  {
    q: "What material is commonly used for retail display racks?",
    a: "Metal racks, including mild-steel configurations, are commonly used for retail applications. The appropriate material and thickness depend on the rack's purpose, product weight and required specifications.",
  },
  {
    q: "Are display racks available for bulk orders?",
    a: "Bulk orders depend on the product category, quantity and supplier's commercial terms. Share your estimated order quantity to confirm availability and pricing.",
  },
  {
    q: "What details are needed to get a display rack quotation?",
    a: "Provide the rack category, approximate dimensions, required quantity, material or finish preferences and delivery PIN code. Photographs of your store or an existing rack can also help.",
  },
  {
    q: "Do you supply display racks to different areas of Gurgaon?",
    a: "You can submit enquiries for different Gurgaon locations. Share your exact sector or PIN code to check transportation and delivery feasibility for your order.",
  },
  {
    q: "Can I order different types of racks for one showroom?",
    a: "Yes, you can enquire about multiple rack categories for a single retail project. The available options, quantities and specifications should be confirmed together before the order is finalised.",
  },
];

/* =====================================================
   REUSABLE COMPONENTS
===================================================== */

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  extra,
  center = false,
  light = false,
}) {
  return (
    <div className={`mb-12 max-w-7xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
            light
              ? "bg-white/10 text-orange-300 ring-1 ring-white/15"
              : "bg-orange-50 text-orange-600 ring-1 ring-orange-100"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
      )}

      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.7rem] ${
          light ? "!text-white" : "text-[#0B2960]"
        }`}
      >
        {title}
      </h2>

      <div
        className={`mt-5 h-1 w-16 rounded-full bg-[#F97316] ${
          center ? "mx-auto" : ""
        }`}
      />

      {description && (
        <p
          className={`mt-5 text-base leading-8 sm:text-lg ${
            light ? "text-white" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}

      {extra && (
        <p
          className={`mt-3 text-base leading-8 sm:text-lg ${
            light ? "text-white" : "text-slate-600"
          }`}
        >
          {extra}
        </p>
      )}
    </div>
  );
}

function ContactButtons({ onRequestQuote, dark = false, quoteLabel = "Request a Quotation" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition duration-300";

  const outline = dark
    ? "border border-white/25 text-white hover:bg-white/10"
    : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white";

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onRequestQuote}
        className="group inline-flex items-center gap-3 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-[#EA580C]"
      >
        {quoteLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <Link href="/contact-us" className={`${base} ${outline}`}>
        Contact Our Team
      </Link>

      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${outline}`}
      >
        <MessageCircle size={16} />
        WhatsApp Enquiry
      </a>
    </div>
  );
}

/* =====================================================
   RACK CATEGORY CARD
===================================================== */

function RackCard({ item, index, onRequestQuote }) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={fadeUp}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#F7931E]/40 hover:shadow-xl"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12469C]/[0.07] text-[#12469C] transition duration-300 group-hover:bg-[#12469C] group-hover:text-white">
          <Icon size={25} />
        </span>

        <span className="text-3xl font-black text-slate-100 transition group-hover:text-orange-100">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-6 text-lg font-extrabold leading-snug text-[#10243F]">
        {item.title}
      </h3>

      <p className="mt-2 text-sm font-semibold text-[#F7931E]">{item.short}</p>

      <div className="mt-4 flex-1 space-y-3 text-sm leading-7 text-slate-600">
        {item.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <button
        type="button"
        onClick={onRequestQuote}
        className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-left text-sm font-bold text-[#12469C] transition hover:text-[#F7931E]"
      >
        {item.cta}
        <ArrowRight size={17} className="shrink-0" />
      </button>
    </motion.div>
  );
}

/* =====================================================
   PAGE
===================================================== */

export default function Gurugram() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const shouldReduceMotion = useReducedMotion();

  const openQuotePopup = () => setQuoteOpen(true);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <main className="overflow-hidden bg-white text-slate-800 antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* =====================================================
          01. HERO SECTION
      ====================================================== */}

      <section className="relative isolate overflow-hidden bg-[#F3F6FC]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#12469C]/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#F7931E]/10 blur-3xl" />

        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div className="h-full w-full bg-[linear-gradient(to_right,#12469C_1px,transparent_1px),linear-gradient(to_bottom,#12469C_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <Container className="relative z-10 grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          {/* LEFT CONTENT */}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#12469C] shadow-sm">
              <MapPin className="h-4 w-4 text-[#F7931E]" />
              Gurgaon (Gurugram), Haryana
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#10243F] sm:text-5xl lg:text-[3.55rem]">
              Display Rack Manufacturer in{" "}
              <span className="text-[#F7931E]">Gurgaon</span>
            </h1>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F7931E]" />

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52647A] sm:text-lg">
              Do you want to establish a supermarket, grocery store or new
              retail outlet in Gurgaon? An important consideration when
              establishing your business is how you display your goods.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
              Suitably displaying your products allows customers to easily
              locate items and also enables you to effectively manage your
              space. Again whether you operate a local grocery store, chemist
              or larger retail outlet – the display racks you select should be
              appropriate for both your goods and business.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
              Arya Insulation Pvt. Ltd provide a variety of display rack
              solutions to meet diverse retail and business needs. Our products
              include supermarket display, gondola and grocery display racks
              together with clothing and shoe display solutions along with
              other specific retail display products.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
              If you are seeking a Display Rack Manufacturer in Gurgaon then
              browse through our product range. Provide details of your
              business to allow us to advise you on appropriate display
              solutions – and obtain an estimate for products that suit your
              needs.
            </p>

            <div className="mt-8">
              <ContactButtons onRequestQuote={openQuotePopup} />
            </div>
          </motion.div>

          {/* RIGHT ENQUIRY FORM */}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border-[12px] border-[#F7931E]/10" />

            <div className="relative overflow-hidden rounded-[26px] border border-white bg-white p-5 shadow-[0_25px_70px_-20px_rgba(16,36,63,0.22)] sm:p-8">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <div className="mb-7">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F7931E]">
                  Gurgaon Display Rack Enquiry
                </span>

                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#10243F] sm:text-3xl">
                  Get a Quick <span className="text-[#F7931E]">Quotation</span>
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Share your rack requirements and store details to discuss
                  suitable options.
                </p>
              </div>

              <form action="" method="GET" className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                    />

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      required
                      className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
                    />
                  </div>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Mobile number"
                      required
                      className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                </div>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold text-[#334155]">
                    Select Rack Type*
                  </label>

                  <div className="relative">
                    <Layers3
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                    />

                    <select
                      name="rack_type"
                      required
                      defaultValue=""
                      className="h-[52px] w-full appearance-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-10 text-sm text-gray-600 outline-none transition focus:border-[#F7931E] focus:bg-white"
                    >
                      <option value="" disabled>
                        Select display rack type
                      </option>

                      {RACK_TYPES.map((rack) => (
                        <option key={rack.title} value={rack.title}>
                          {rack.title}
                        </option>
                      ))}

                      <option value="Custom Display Rack">
                        Custom Display Rack
                      </option>
                      <option value="Other">Other</option>
                    </select>

                    <ChevronDown
                      size={17}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />
                  </div>
                </div>

                <div className="relative">
                  <MapPin
                    size={17}
                    className="absolute left-4 top-4 text-[#12469C]/60"
                  />

                  <input
                    type="text"
                    name="location"
                    placeholder="Gurgaon sector / delivery PIN code"
                    className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white"
                  />
                </div>

                <div className="relative">
                  <MessageSquareText
                    size={17}
                    className="absolute left-4 top-4 text-[#12469C]/60"
                  />

                  <textarea
                    name="requirements"
                    rows={3}
                    placeholder="Tell us about your requirements..."
                    required
                    className="w-full resize-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#F7931E] text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E77F0B]"
                >
                  Submit Your Enquiry
                  <ArrowRight size={19} />
                </button>

                <p className="text-center text-xs text-gray-500">
                  Share your requirements and our team will get in touch.
                </p>
              </form>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================
          02. DISPLAY RACKS FOR DIFFERENT RETAIL BUSINESSES
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Display Rack Categories"
            title="Display Racks for Different Retail Businesses in Gurgaon"
            description="Gurgaon has a diverse retail environment, with neighbourhood grocery shops, supermarkets, fashion stores, pharmacies, electronics showrooms and other commercial outlets."
            extra="Each business needs a different type of display arrangement. A supermarket may require several rows of gondola racks, while a clothing showroom may need hanging rails and multi-way display stands. Explore our range of display racks for different business requirements."
          />

          <motion.div
            variants={stagger}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {RACK_TYPES.map((item, index) => (
              <RackCard
                key={item.title}
                item={item}
                index={index}
                onRequestQuote={openQuotePopup}
              />
            ))}
          </motion.div>
        </Container>
      </section>

      {/* =====================================================
          03. PRODUCTS
      ====================================================== */}

      <Products />

      {/* =====================================================
          04. CHOOSING THE RIGHT DISPLAY RACK
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#12469C]/[0.05] blur-3xl" />

        <Container>
          <SectionHeading
            eyebrow="Planning Guide"
            title="Choosing the Right Display Rack for Your Gurgaon Store"
            description="Consider how you will manage your shop – allowing customers to walk around and easily retrieve items from shelving (which should also be able to support the goods that you place on them)."
            extra="Here are some things to discuss before finalising your display racks."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST.map(({ icon: Icon, title, paras }, index) => (
              <motion.div
                key={title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#12469C]/30 hover:shadow-lg"
              >
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#F7931E] transition-all group-hover:w-full" />

                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#12469C]/[0.07] text-[#12469C] transition group-hover:bg-[#12469C] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <span className="text-3xl font-black text-slate-100">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-extrabold text-[#10243F]">
                  {title}
                </h3>

                <div className="mt-3 flex-1 space-y-3 text-sm leading-7 text-slate-600">
                  {paras.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#12469C]/10 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <ClipboardCheck size={24} />
              </span>

              <div>
                <h3 className="text-lg font-extrabold text-[#0B2960]">
                  Share Your Store Layout
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Sharing a floor plan, store photographs or approximate
                  measurements can help clarify the requirements before a
                  quotation is prepared.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          05. GURGAON & GURUGRAM SERVICE AREAS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#0B2960] py-16 sm:py-20">
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <Container className="relative">
          <SectionHeading
            eyebrow="Gurgaon & Gurugram Service Areas"
            title="Display Rack Requirements Across Gurgaon and Gurugram"
            description="Apart from existing shopping and business locations, Gurgaon has also developed new housing and business areas. The needs of a small local store can vary from those of a shop in a larger shopping mall (for example showrooms and supermarkets)."
            extra="We welcome enquiries from businesses located in different parts of Gurgaon, including:"
            light
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {AREAS.map((area, index) => (
              <motion.div
                key={area}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (index % 8) * 0.04 }}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-sm font-semibold text-white transition hover:border-orange-400/50 hover:bg-white/10 sm:px-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  <MapPin size={16} />
                </span>
                {area}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm leading-8 text-blue-100 sm:text-base">
              Please give us details of your location (market(s), shopping
              centre(s) and/or home address). We can then suggest suitable
              options to meet your needs.
            </p>

            <p className="mt-4 text-sm leading-8 text-blue-100 sm:text-base">
              We can also tell you the cost of delivering goods to your
              nominated location (as identified by PIN code) together with the
              number of goods to be delivered.
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================
          06. PRICE OF DISPLAY RACKS IN GURGAON
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Display Rack Pricing"
            title="What Is the Price of Display Racks in Gurgaon?"
            description="Prices for display racks can differ. Both a simple wall display and a full sized supermarket gondola require different materials and are constructed in different ways."
            extra="To help obtain a precise price quote you should take into account:"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRICE_FACTORS.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#F7931E] transition group-hover:bg-[#F7931E] group-hover:text-white">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#10243F]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#F3F6FC] p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-extrabold text-[#0B2960]">
                  Need a Display Rack Price Estimate?
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Inform the supplier of the rack details (type, size and
                  number of racks) together with a Gurgaon PIN code for
                  delivery. This will assist them to give you more suitable
                  quotes.
                </p>

                <p className="mt-2 text-sm font-semibold leading-7 text-[#0B2960]">
                  Compare quotes based on similar details – not just price.
                </p>
              </div>

              <button
                type="button"
                onClick={openQuotePopup}
                className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#F7931E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#E77F0B]"
              >
                Get Price Details
                <Calculator size={18} />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          07. NEW STORES & RETAIL PROJECTS (NEW SECTION)
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#F7931E]/[0.08] blur-3xl" />

        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            {/* LEFT */}
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="New Stores & Retail Projects"
                title="Display Rack Enquiries for New Stores and Retail Projects"
                description="There are many areas to consider when setting up a new retail outlet – for example selecting a suitable site and organising merchandise. Arya Insulation Pvt. Ltd. can assist with rack requirements – and preparing some key information can help when buying."
              />

              <p className="-mt-6 mb-8 text-base leading-8 text-slate-600">
                These details help establish which rack options are relevant to
                your project and what should be included in the quotation.
              </p>

              <ContactButtons onRequestQuote={openQuotePopup} />
            </div>

            {/* RIGHT */}
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                <ClipboardCheck size={16} />
                Keep These Ready
              </span>

              <h3 className="mt-5 text-2xl font-extrabold text-[#10243F] sm:text-3xl">
                Details to Have Available
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Whilst talking to us about your requirements for display racks,
                please have available:
              </p>

              <div className="mt-8 space-y-3">
                {ENQUIRY_DETAILS.map(({ icon: Icon, text }, index) => (
                  <motion.div
                    key={text}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 transition hover:border-orange-200 hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#12469C]/[0.07] text-[#12469C] transition group-hover:bg-[#F7931E] group-hover:text-white">
                      <Icon size={20} />
                    </span>

                    <p className="flex-1 text-sm font-semibold leading-6 text-[#10243F]">
                      {text}
                    </p>

                    <MoveRight className="hidden shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#F7931E] sm:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          08. WHY CONSIDER ARYA INSULATION
      ====================================================== */}

      <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Why Arya Insulation"
            title="Why Consider Arya Insulation for Your Display Rack Requirements?"
            description="When choosing display racks for a shop or supermarket, the product specifications and available configurations are just as important as the price."
          />

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            {/* LEFT */}

            <div className="relative overflow-hidden rounded-[28px] bg-[#102D60] p-6 shadow-xl sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                  Our Range
                </span>

                <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
                  Racks for Food Stores, Clothing and More
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100">
                  Arya Insulation Pvt. Ltd provide a wide range of display
                  racks – including for food stores, clothing and other
                  specific items.
                </p>

                <p className="mt-6 text-sm font-bold leading-7 text-white">
                  Prior to placing an order, please consider:
                </p>

                <div className="mt-4 grid gap-3">
                  {BEFORE_ORDER.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.07 }}
                      className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-white">
                        <Check size={17} />
                      </span>

                      <p className="text-sm leading-7 text-blue-50">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                <ShieldCheck size={16} />
                Know What You Receive
              </span>

              <h3 className="mt-5 text-2xl font-extrabold text-[#10243F] sm:text-3xl">
                Review Before You Order
              </h3>

              <p className="mt-4 flex-1 text-sm leading-8 text-slate-600 sm:text-base">
                Carefully considering these issues ensures that you fully
                understand what will be supplied to you when placing your
                order.
              </p>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className="flex w-full items-center justify-between gap-3 rounded-xl bg-[#F7931E] px-5 py-4 text-left text-sm font-extrabold text-white transition hover:bg-[#E77F0B]"
                >
                  Discuss Your Requirements
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                    <ArrowRight size={19} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          09. FAQ SECTION
      ====================================================== */}

      <section className="bg-[#F8FAFD] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="FAQs - Display Racks"
            description="Find answers to common questions about display racks in Gurgaon and Gurugram."
            center
          />

          <div className="mx-auto max-w-5xl space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border transition duration-300 ${
                    isOpen
                      ? "border-orange-200 bg-orange-50/40 shadow-md shadow-orange-500/5"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`gurugram-faq-${index}`}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                            isOpen
                              ? "bg-orange-500 text-white"
                              : "bg-[#F1F5FA] text-[#0B2960]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="pt-1 text-sm font-bold leading-6 text-[#0B2960] sm:text-base">
                          {faq.q}
                        </span>
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "rotate-180 bg-orange-500 text-white"
                            : "bg-[#F1F5FA] text-[#0B2960]"
                        }`}
                      >
                        <ChevronDown size={17} />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`gurugram-faq-${index}`}
                      className="px-5 pb-5 sm:pl-[4.5rem] sm:pr-6"
                    >
                      <p className="border-t border-orange-100 pt-4 text-sm leading-8 text-slate-600">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* =====================================================
          10. FINAL CTA
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#12469C]/[0.06] blur-3xl" />

        <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#F7931E]/[0.08] blur-3xl" />

        <Container>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#E1E8F2] bg-white px-6 py-10 text-center shadow-[0_20px_60px_rgba(16,36,63,0.07)] sm:px-12 sm:py-14 lg:px-20"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-[#12469C]/[0.04]" />

            <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border-[28px] border-[#F7931E]/[0.05]" />

            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-[#12469C]/[0.05] px-4 py-2">
                <MessageCircle size={15} className="text-[#12469C]" />

                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#12469C]">
                  Get in Touch With Arya Insulation
                </span>
              </div>

              <h2 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#10243F] sm:text-4xl lg:text-5xl">
                Looking for Display Racks for Your{" "}
                <span className="text-[#12469C]">Gurgaon Business?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Whether you are setting up a supermarket, expanding a grocery
                shop or upgrading your retail showroom, start with the products
                you want to display and the space available in your store.
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Arya Insulation Pvt. Ltd. welcomes enquiries for different
                display rack categories, including supermarket racks, gondola
                shelving, grocery racks, garment displays and other retail
                fixtures.
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Share your requirements, approximate quantity, preferred
                specifications and delivery location to discuss the available
                options and request a quotation.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#12469C] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#12469C]/20 transition hover:-translate-y-1 hover:bg-[#0A347B]"
                >
                  Request a Quotation
                  <MoveUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-3 rounded-xl border border-[#12469C]/20 px-7 py-4 text-sm font-bold text-[#12469C] transition hover:bg-[#12469C] hover:text-white"
                >
                  <Phone size={17} />
                  Contact Our Team
                </Link>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-[#12469C]/20 px-7 py-4 text-sm font-bold text-[#12469C] transition hover:bg-[#12469C] hover:text-white"
                >
                  <MessageCircle size={17} />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================
          QUOTE POPUP
      ====================================================== */}

      <Popup
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        place="Gurgaon"
      />
    </main>
  );
}
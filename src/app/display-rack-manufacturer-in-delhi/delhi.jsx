
"use client";

import { useState } from "react";
import { AnimatePresence, useReducedMotion, motion } from "framer-motion";
import {
  ShoppingCart,
  Layers,
  Store,
  Apple,
  Shirt,
  Footprints,
  Pill,
  Smartphone,
  Sparkles,
  Cake,
  Phone,
  MessageCircle,
  ChevronDown,
  Check,
  Ruler,
  Boxes,
  Package,
  Weight,
  Palette,
  MapPin,
  Truck,
  ArrowRight,
  ArrowLeft,
  Send,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Warehouse,
  MoveRight,
  MoveUpRight,
  Grid2X2,
  User,
  Mail,
  MessageSquareText,
  Layers3,
} from "lucide-react";
import Products from "@/components/Products";

/* -------------------------------------------------------
   CONTACT DETAILS
------------------------------------------------------- */

const PHONE = "+918587901795";
const WHATSAPP = "918587901795";

const BRAND = {
  navy: "#0B2960",
  navyDeep: "#071B42",
  orange: "#F97316",
  blue: "#1D6FE8",
  soft: "#F5F8FC",
};



/* -------------------------------------------------------
   SHARED HEADER POPUP
   Header.jsx listens for this event.
------------------------------------------------------- */

function openDelhiQuotePopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("openQuotePopup", {
        detail: {
          productName: "Display Rack Enquiry - Delhi",
        },
      })
    );
  }
}

/* -------------------------------------------------------
   ANIMATION VARIANTS
------------------------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/* -------------------------------------------------------
   CONTENT
------------------------------------------------------- */

const RACK_TYPES = [
  {
    icon: ShoppingCart,
    title: "Supermarket Display Racks",
    short: "Organised product display solutions for retail stores.",
    text: [
      "Supermarket display racks provide a way of categorising products and making them easy to locate. Both wall-mounted and free-standing display racks can be used in supermarkets, departmental stores and larger grocery stores.",
    ],
  },
  {
    icon: Layers,
    title: "Gondola Display Racks",
    short: "Single-sided and double-sided retail shelving.",
    text: [
      "Used extensively in supermarkets and structured retail outlets, gondola display racks can be used to display products on one or both sides.",
      "Single-sided gondola racks are typically mounted on store walls. Double-sided gondola racks are usually placed down the middle of store aisles.",
      "Product type and available aisle space should be taken into consideration when determining rack size.",
    ],
  },
  {
    icon: Store,
    title: "Grocery & Kirana Racks",
    short: "Space-efficient shelving for everyday retail products.",
    text: [
      "Grocery and Kirana shops often have limited floor space. Suitable display racks can be used to effectively arrange products and allow easy access for shoppers and staff.",
      "Packaged grocery items, confectionery, beverages and other products can be displayed using wall-mounted or free-standing racks according to your store configuration.",
    ],
  },
  {
    icon: Apple,
    title: "Fruit & Vegetable Racks",
    short: "Practical display arrangements for fresh produce.",
    text: [
      "Fruit and vegetable display racks are used in supermarkets and specialist fruit and vegetable stores.",
      "Consider the type of produce, available space, ease of customer access and ease of cleaning when determining which display racks to use.",
    ],
  },
  {
    icon: Shirt,
    title: "Clothing Display Racks",
    short: "Retail display options for garments and apparel.",
    text: [
      "Display racks can be used in clothing stores to allow customers to view a range of clothing items without crowding.",
      "Depending on the clothing to be displayed, different styles can be used, including circular, 4-way, hanging and sari racks.",
    ],
  },
  {
    icon: Footprints,
    title: "Shoe Display Racks",
    short: "Organised display solutions for footwear stores.",
    text: [
      "Shoe display racks are used to categorise and display a range of shoe styles and types.",
      "Consider how many items you wish to display and the amount of wall and floor space available when deciding on suitable racks.",
    ],
  },
  {
    icon: Pill,
    title: "Pharmacy & Medical Racks",
    short: "Shelving for medicines and healthcare products.",
    text: [
      "Pharmacy and medical store display racks can be used to categorise products such as medicines and beauty items.",
      "Display rack size and shelving configurations should be determined according to product size and available store space.",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile & Electronic Racks",
    short: "Display arrangements for electronic retail products.",
    text: [
      "Mobile and electronic stores require suitable display racks for displaying a variety of products.",
      "Different product ranges can be displayed in separate sections according to your specific requirements.",
    ],
  },
  {
    icon: Sparkles,
    title: "Beauty & Cosmetics Racks",
    short: "Organised product presentation for beauty stores.",
    text: [
      "Beauty and cosmetics display racks can be used to categorise beauty and personal care products.",
      "Rack size and configuration should be chosen according to product dimensions and store space.",
    ],
  },
  {
    icon: Cake,
    title: "Bakery & Sweets Racks",
    short: "Product display solutions for bakeries and sweet shops.",
    text: [
      "Display racks can be used in bakeries and sweet shops to allow easy product viewing and shopping for customers.",
      "Consider the products to be displayed and appropriate storage conditions when identifying suitable racks.",
    ],
  },
];

const CHECKLIST = [
  {
    icon: Ruler,
    title: "Measure Store Space",
    text: "Measure both floor and wall space within your store. Allow room for customers and staff to move around easily. For supermarkets, also measure aisle widths and determine where double-sided gondola racks should be located.",
  },
  {
    icon: Boxes,
    title: "Choose Appropriate Racks",
    text: "Different products often require different display rack solutions. Small packaged goods, clothing and footwear may require different shelf sizes and rack types.",
  },
  {
    icon: Package,
    title: "Check Materials",
    text: "Before ordering, ask for information regarding the materials used to construct display racks, including material thickness, rack design and coating details.",
  },
  {
    icon: Weight,
    title: "Check Weight Capacity",
    text: "Check the weight capacity of individual shelves and the complete display rack. This is particularly important when heavier products are to be displayed.",
  },
  {
    icon: Layers,
    title: "Number of Shelves",
    text: "Decide how many display rack shelves you require. Also determine whether you need racks with adjustable shelving.",
  },
  {
    icon: Palette,
    title: "Colour & Finish",
    text: "Think about which colours would work well with your store and check available colour options. You can also share store photos or a store plan to discuss suitable rack configurations.",
  },
];

const AREAS = [
  "Karol Bagh",
  "Chandni Chowk",
  "Lajpat Nagar",
  "Connaught Place",
  "Rohini",
  "Pitampura",
  "Dwarka",
  "Janakpuri",
  "Rajouri Garden",
  "Shahdara",
  "Mayur Vihar",
  "Uttam Nagar",
];

const COST_FACTORS = [
  ["Dimensions", "Height, width and depth"],
  ["Materials", "Type and thickness"],
  ["Shelves", "Number and position of shelves"],
  ["Weight capacity", "Per shelf and complete rack"],
  ["Colour and finish", "Selected finish and colour"],
  ["Quantity", "Number of racks to order"],
  ["Delivery", "Destination and transport details"],
];

const SUPPORT = [
  "Identify suitable display rack types for your business and products.",
  "Discuss rack dimensions, materials, shelving and weight capacity.",
  "Review store photos or a store plan to analyse available space.",
  "Discuss order quantities and delivery details.",
  "Review quotes and examine product details and costs before placing orders.",
];

const ORDER_STEPS = [
  {
    title: "Tell Us About Your Business",
    text: "Share your business type, such as a supermarket, grocery shop, Kirana store, pharmacy or other retail outlet.",
  },
  {
    title: "Choose the Rack Types",
    text: "Tell us which display racks you require, such as supermarket, gondola, grocery, wall-mounted, fruit and vegetable, clothing or pharmacy racks.",
  },
  {
    title: "Share Sizes & Quantity",
    text: "Provide approximate rack dimensions and the number of racks you wish to order.",
  },
  {
    title: "Confirm Delivery Location",
    text: "Share your delivery destination and post code so that delivery requirements can be discussed.",
  },
];

const FAQS = [
  {
    q: "Is Arya Insulation a display rack manufacturer and supplier in Delhi?",
    a: "Yes. Arya Insulation Pvt Ltd provides display rack services for a wide variety of retail outlets, including supermarkets, grocery and Kirana stores, pharmacies and other retail businesses.",
  },
  {
    q: "What types of display racks does Arya Insulation supply?",
    a: "Our range includes supermarket, gondola, grocery and Kirana, fruit and vegetable, clothing, shoe, pharmacy, mobile and electronic store, beauty and bakery display racks.",
  },
  {
    q: "What is the cost of display racks in Delhi?",
    a: "Cost varies depending on rack dimensions, materials and thickness, number and position of shelves, weight capacity, colour and finish, order size and delivery details. Share your requirements to obtain a quote.",
  },
  {
    q: "Can I order display racks in specific sizes?",
    a: "Please let us know your desired rack sizes, including height, width and depth, together with preferred colours. Availability of particular rack sizes will depend on the product types required.",
  },
  {
    q: "Which display racks are suitable for small grocery and Kirana stores?",
    a: "Both wall-mounted and smaller free-standing display racks can be suitable for small grocery stores. Suitability depends on floor space and the need to allow easy access for customers and staff.",
  },
  {
    q: "Are double-sided gondola display racks suitable for supermarkets?",
    a: "Yes. Double-sided gondola racks are often placed down the centre of supermarket aisles to display products on both sides. Rack size should be determined according to store configuration, aisle width and product type.",
  },
  {
    q: "What information do I need to provide to obtain a quote?",
    a: "Share the types of display racks you wish to order, approximate rack dimensions, order quantity and delivery post code. Store photos or a store plan can also help in analysing your requirements.",
  },
  {
    q: "Can I order display racks in large numbers?",
    a: "Ordering details, including minimum order sizes, vary according to product type. Please contact us to discuss your anticipated order quantities.",
  },
  {
    q: "Do you organise delivery and installation of display racks in Delhi?",
    a: "Delivery and installation arrangements depend on your specified delivery destination and product type. Share your post code and requirements to discuss the details.",
  },
  {
    q: "Can I order display racks in Delhi for delivery to other cities?",
    a: "Yes. We receive requests from customers based in cities throughout India. Transport and delivery costs will depend on the destination and order size.",
  },
];

/* -------------------------------------------------------
   REUSABLE COMPONENTS
------------------------------------------------------- */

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
  center = false,
  light = false,
}) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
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
            light ? "!text-white" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function PrimaryButton({ children = "Get a Quote", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

function ContactButtons({ dark = false, large = false }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition duration-300 focus:outline-none focus-visible:ring-4";

  return (
    <div className="flex flex-wrap gap-3">
      <PrimaryButton onClick={openDelhiQuotePopup}>
        Request a Quote
      </PrimaryButton>

      <a
        href={`tel:${PHONE}`}
        className={`${base} ${
          dark
            ? "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/30"
            : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white focus-visible:ring-blue-200"
        } ${large ? "px-6 py-4" : ""}`}
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>

      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${
          dark
            ? "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/30"
            : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white focus-visible:ring-blue-200"
        } ${large ? "px-6 py-4" : ""}`}
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}

/* -------------------------------------------------------
   HERO RACK VISUAL
------------------------------------------------------- */

function RackVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[530px]">
      <div className="absolute -inset-5 rounded-[2.5rem] bg-orange-400/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
              Retail storage solutions
            </span>
            <h3 className="mt-2 text-xl font-extrabold text-[#0B2960] sm:text-2xl">
              Display Rack Systems
            </h3>
          </div>

          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
            <Warehouse className="h-6 w-6" />
          </span>
        </div>

        <div className="relative mt-7 rounded-2xl bg-[#F2F6FC] p-5 sm:p-7">
          <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0B2960] shadow-sm">
            Retail ready
          </div>

          <div className="mx-auto flex max-w-[300px] items-end justify-center gap-3 pt-9">
            <div className="relative h-64 w-full max-w-[245px]">
              <div className="absolute inset-y-0 left-2 w-2 rounded-full bg-[#0B2960]" />
              <div className="absolute inset-y-0 right-2 w-2 rounded-full bg-[#0B2960]" />

              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="absolute left-0 right-0 h-3 rounded-sm bg-[#0B2960] shadow-sm"
                  style={{ top: `${22 + item * 62}px` }}
                />
              ))}

              <div className="absolute left-7 right-7 top-2 flex h-12 items-end justify-center gap-2">
                <div className="h-9 w-7 rounded-t-md bg-orange-400" />
                <div className="h-11 w-8 rounded-t-md bg-blue-500" />
                <div className="h-8 w-7 rounded-t-md bg-emerald-500" />
                <div className="h-10 w-7 rounded-t-md bg-amber-400" />
              </div>

              <div className="absolute left-7 right-7 top-[67px] flex h-12 items-end justify-center gap-2">
                <div className="h-8 w-8 rounded-t-md bg-sky-500" />
                <div className="h-11 w-7 rounded-t-md bg-orange-400" />
                <div className="h-9 w-8 rounded-t-md bg-violet-500" />
                <div className="h-10 w-7 rounded-t-md bg-emerald-500" />
              </div>

              <div className="absolute left-7 right-7 top-[129px] flex h-12 items-end justify-center gap-2">
                <div className="h-10 w-7 rounded-t-md bg-amber-400" />
                <div className="h-8 w-8 rounded-t-md bg-blue-500" />
                <div className="h-11 w-7 rounded-t-md bg-orange-400" />
                <div className="h-9 w-8 rounded-t-md bg-pink-500" />
              </div>

              <div className="absolute left-7 right-7 top-[191px] flex h-12 items-end justify-center gap-2">
                <div className="h-9 w-8 rounded-t-md bg-emerald-500" />
                <div className="h-11 w-7 rounded-t-md bg-orange-400" />
                <div className="h-8 w-8 rounded-t-md bg-blue-500" />
                <div className="h-10 w-7 rounded-t-md bg-amber-400" />
              </div>

              <div className="absolute -bottom-1 left-0 right-0 h-2 rounded-full bg-[#0B2960]" />
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
            <span className="text-xs font-semibold text-slate-500">
              Designed for retail spaces
            </span>
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              Multiple rack types
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            ["10+", "Rack categories"],
            ["Delhi", "Service location"],
            ["India", "Enquiries"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="rounded-xl bg-[#F7F9FC] px-2 py-3 text-center"
            >
              <p className="text-lg font-extrabold text-[#0B2960]">{value}</p>
              <p className="mt-1 text-[10px] font-medium text-slate-500 sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:flex">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-extrabold text-[#0B2960]">
            Retail Rack Solutions
          </p>
          <p className="text-xs text-slate-500">For different business needs</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   PAGE
------------------------------------------------------- */

export default function Delhi() {

    const [active, setActive] = useState(0);

const current = RACK_TYPES[active] ?? RACK_TYPES[0];
const Icon = current.icon;

const nextSlide = () => {
  setActive((prev) => (prev + 1) % RACK_TYPES.length);
};

const prevSlide = () => {
  setActive((prev) =>
    prev === 0 ? RACK_TYPES.length - 1 : prev - 1
  );
};
  const [openFaq, setOpenFaq] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport: { once: true, amount: 0.12 },
        variants: stagger,
      };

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
          HERO
      ===================================================== */}

    
<section className="relative isolate overflow-hidden bg-[#F3F6FC]">

  {/* Background Decorations */}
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
        Delhi, India
      </span>

      <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#10243F] sm:text-5xl lg:text-[3.55rem]">
        Display Rack Manufacturer &amp;{" "}
        <span className="text-[#F7931E]">
          Supplier in Delhi
        </span>
      </h1>

      <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F7931E]" />

      <p className="mt-7 max-w-2xl text-base leading-8 text-[#52647A] sm:text-lg">
        Looking for a display rack manufacturer in Delhi? Arya
        Insulation Pvt. Ltd. provides display rack solutions for a
        variety of retail outlets, including supermarkets, grocery
        stores, pharmacies and other businesses.
      </p>

      <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
        Whether you are establishing a new retail outlet, starting a
        supermarket or redesigning an existing store, we can help you
        discuss suitable display rack options according to your
        products, available space and order requirements.
      </p>

      {/* CTA BUTTONS */}
      <div className="mt-8">
        <ContactButtons dark large />
      </div>

      {/* PRODUCT CATEGORIES */}
      <div className="mt-9 grid max-w-xl grid-cols-2 gap-x-5 gap-y-4 border-t border-[#12469C]/10 pt-6">
        {[
          "Supermarket Racks",
          "Gondola Racks",
          "Grocery Racks",
          "Pharmacy Racks",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F7931E]" />
            <span className="text-sm font-semibold text-[#334155]">
              {item}
            </span>
          </div>
        ))}
      </div>

    </motion.div>

    {/* RIGHT ENQUIRY FORM */}
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className="relative"
    >

      {/* Decorative Background */}
      <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border-[12px] border-[#F7931E]/10" />

      <div className="relative overflow-hidden rounded-[26px] border border-white bg-white p-5 shadow-[0_25px_70px_-20px_rgba(16,36,63,0.22)] sm:p-8">

        {/* Top Accent */}
        <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

        {/* FORM HEADER */}
        <div className="mb-7">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F7931E]">
            Let's Discuss Your Project
          </span>

          <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#10243F] sm:text-3xl">
            Get a Quick{" "}
            <span className="text-[#F7931E]">Quotation</span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#64748B]">
            Tell us about your display rack requirements. Our team
            will help you discuss suitable solutions for your store.
          </p>
        </div>

        {/* FORM */}
        <form action="" method="GET" className="space-y-4">

          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-xs font-bold text-[#334155]">
                Your Name*
              </label>
              <div className="relative">
                <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60" />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold text-[#334155]">
                Mobile Number*
              </label>
              <div className="relative">
                <Phone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter mobile number"
                  required
                  className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-[#334155]">
              Email Address*
            </label>
            <div className="relative">
              <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
                className="h-[52px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-[#334155]">
              Select Rack Type*
            </label>
            <div className="relative">
              <Layers3 size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60" />
              <select
                name="rack_type"
                required
                defaultValue=""
                className="h-[52px] w-full appearance-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-10 text-sm text-gray-600 outline-none transition focus:border-[#F7931E] focus:bg-white"
              >
                <option value="" disabled>Select display rack type</option>
                <option value="Supermarket Rack">Supermarket Rack</option>
                <option value="Gondola Display Rack">Gondola Display Rack</option>
                <option value="Grocery Rack">Grocery Rack</option>
                <option value="Pharmacy Rack">Pharmacy Rack</option>
                <option value="Wall Display Rack">Wall Display Rack</option>
                <option value="Retail Display Rack">Retail Display Rack</option>
                <option value="Custom Display Rack">Custom Display Rack</option>
                <option value="Other">Other</option>
              </select>
              <ChevronDown size={17} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold text-[#334155]">
              Your Requirements*
            </label>
            <div className="relative">
              <MessageSquareText size={17} className="absolute left-4 top-4 text-[#12469C]/60" />
              <textarea
                name="requirements"
                rows={3}
                placeholder="Tell us about your requirements..."
                required
                className="w-full resize-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-[#F7931E] focus:bg-white"
              />
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-xl bg-[#F7931E] text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E77F0B] hover:shadow-xl"
          >
            Submit Your Enquiry
            <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="text-center text-xs text-gray-500">
            Share your requirements and our team will get in touch with you.
          </p>

        </form>
      </div>
    </motion.div>

  </Container>
</section>


                  {/* --------------------------- Products --------------------------- */}
                  <Products />

      {/* =====================================================
          HOW TO CHOOSE
      ===================================================== */}

      <section className="py-12 sm:py-14">
        <Container>
          <SectionHeading
            eyebrow="Planning Guide"
            title="How to Choose Suitable Display Racks"
            description="Before ordering display racks, analyse your store requirements to determine which options may work best for your business."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST.map(({ icon: Icon, title, text }, index) => (
              <motion.div
                key={title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-orange-200 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-2xl font-black text-slate-100">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#0B2960]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-9 rounded-2xl bg-[#F5F8FC] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2960]">
                Need help choosing the right rack?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Discuss your store layout, product types and rack
                requirements with our team.
              </p>
            </div>
            <div className="mt-5 shrink-0 sm:mt-0">
              <PrimaryButton onClick={openDelhiQuotePopup}>
                Discuss Your Requirement
              </PrimaryButton>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          AREAS SERVED
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#0B2960] py-16 sm:py-20">
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <Container className="relative">
          <SectionHeading
            eyebrow="Delhi Service Areas"
            title="Display Rack Supplier Serving Different Areas of Delhi"
            description="Customers across Delhi contact Arya Insulation Pvt. Ltd. seeking assistance with their display rack requirements. Among other areas, we assist customers based in:"
            light
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {AREAS.map((area, index) => (
              <motion.div
                key={area}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-4 text-sm font-semibold text-white transition hover:border-orange-400/50 hover:bg-white/10 sm:px-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                {area}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-orange-400" />
              <p className="text-sm leading-7 text-blue-100">
                Customers based in these and other areas can provide their
                post codes and order requirements so that delivery and
                transport details can be discussed.
              </p>
            </div>

            <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <Truck className="mt-1 h-6 w-6 shrink-0 text-orange-400" />
              <p className="text-sm leading-7 text-blue-100">
                We also receive enquiries from customers based outside
                Delhi, throughout India. Delivery details and costs depend
                on the destination and order size.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          COST FACTORS
      ===================================================== */}

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Pricing Information"
                title="Factors Influencing Display Rack Cost"
                description="The cost of display racks can vary, even for similarly sized racks, depending on the materials used and other product and order-related factors."
              />

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {COST_FACTORS.map(([label, value], index) => (
                  <div
                    key={label}
                    className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 ${
                      index !== COST_FACTORS.length - 1
                        ? "border-b border-slate-100"
                        : ""
                    }`}
                  >
                    <span className="font-bold text-[#0B2960]">
                      {label}
                    </span>
                    <span className="text-sm text-slate-500">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#F5F8FC] p-7 sm:p-9">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-200/40 blur-3xl" />

              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B2960] text-white">
                  <Building2 className="h-7 w-7" />
                </span>

                <h3 className="mt-6 text-2xl font-extrabold leading-tight text-[#0B2960] sm:text-3xl">
                  Get a Quote for Your Display Rack Requirements
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  Provide details of the types of display racks you require
                  and their approximate dimensions to obtain a quote.
                </p>

                <p className="mt-4 leading-8 text-slate-600">
                  You can also share photos of your store or a store plan to
                  help discuss suitable rack sizes and configurations.
                </p>

                <p className="mt-4 leading-8 text-slate-600">
                  Compare quotes by considering product type, materials,
                  order quantity and delivery requirements.
                </p>

                <div className="mt-7">
                  <PrimaryButton onClick={openDelhiQuotePopup}>
                    Request Your Quote
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

       <section className="relative overflow-hidden bg-[#F5F7FB] py-16 sm:py-20 lg:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-600">
              <Grid2X2 className="h-4 w-4" />
              Our Product Range
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B2960] sm:text-4xl lg:text-5xl">
              Display Racks – Manufactured and Supplied by{" "}
              <span className="text-orange-500">Arya Insulation</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              Varying retail outlets require different display rack
              solutions. The correct type of display rack depends on
              the products sold and the amount of wall and floor space
              available for display.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <span className="mr-2 text-sm font-bold text-[#0B2960]">
              {String(active + 1).padStart(2, "0")}
              <span className="mx-1 text-slate-400">/</span>
              {String(RACK_TYPES.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous rack category"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B2960] shadow-sm transition hover:border-[#0B2960] hover:bg-[#0B2960] hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next rack category"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Slider */}
        <div className="relative overflow-hidden rounded-[2rem] bg-[#071B42] shadow-2xl shadow-blue-950/10">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(59,130,246,0.22),transparent_35%),radial-gradient(circle_at_10%_100%,rgba(249,115,22,0.16),transparent_35%)]" />

          <div className="relative grid min-h-[440px] lg:grid-cols-[0.85fr_1.15fr]">

            {/* Left Visual Panel */}
            <div className="relative flex min-h-[250px] items-center justify-center overflow-hidden border-b border-white/10 p-8 sm:p-12 lg:border-b-0 lg:border-r">
              <div className="absolute h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute h-48 w-48 rounded-full border border-white/10" />
              <div className="absolute h-32 w-32 rounded-full border border-white/10" />

              <AnimatePresence mode="wait">
                <motion.div
                 key={active}
                  initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 8 }}
                  transition={{ duration: 0.35 }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div
className="flex h-32 w-32 items-center justify-center rounded-[2rem] bg-gradient-to-br from-orange-500 to-orange-700 shadow-2xl sm:h-40 sm:w-40"                  >
                    <Icon className="h-16 w-16 text-white sm:h-20 sm:w-20" strokeWidth={1.5} />
                  </div>

                  <span className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-blue-200">
                    Rack Category
                  </span>

                  <p className="mt-2 text-6xl font-black text-white/10 sm:text-7xl">
                    {String(active + 1).padStart(2, "0")}
                  </p>
                </motion.div>
              </AnimatePresence>

              <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/30">
                Arya Insulation
              </span>
            </div>

            {/* Right Content Panel */}
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                    Rack Category
                  </span>

                  <h3 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                    {current.title}
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-blue-100 sm:text-base">
                    {current.short}
                  </p>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {current.text.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-blue-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#quote"
                    className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
                  >
                    Enquire About This Rack
                    <MoveUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mt-7">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-extrabold text-[#0B2960]">
              Explore Rack Categories
            </p>
            <p className="hidden text-xs font-medium text-slate-500 sm:block">
              Select a category to view details
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {RACK_TYPES.map((item, index) => {
              const ItemIcon = item.icon;
              const selected = active === index;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => setActive(index)}
                  aria-pressed={selected}
                  className={`group flex min-h-[76px] items-center gap-3 rounded-xl border p-3 text-left transition duration-300 sm:p-4 ${
                    selected
                      ? "border-[#0B2960] bg-[#0B2960] text-white shadow-lg shadow-blue-950/15"
                      : "border-slate-200 bg-white text-[#0B2960] hover:-translate-y-1 hover:border-orange-300 hover:shadow-md"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                      selected
                        ? "bg-orange-500 text-white"
                        : "bg-orange-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
                    }`}
                  >
                    <ItemIcon className="h-5 w-5" />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-[10px] font-bold opacity-60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 block text-xs font-bold leading-5 sm:text-sm">
                      {item.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-xl font-extrabold text-[#0B2960]">
              Looking for the right display rack for your store?
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Discuss your product display needs, store space and rack
              requirements with Arya Insulation.
            </p>
          </div>

          <a
            href="#quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0B2960] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange-500"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>

      {/* =====================================================
          WHY CHOOSE ARYA
      ===================================================== */}

      <section className="bg-[#F5F8FC] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why Arya Insulation"
            title="Discuss Your Display Rack Requirements With Our Team"
            description="Arya Insulation Pvt Ltd provides display rack services for a wide range of retail outlets, including supermarkets, grocery and Kirana shops, pharmacies and clothing stores."
          />

          <div className="grid items-start gap-10 lg:grid-cols-2">
            <div>
              <h3 className="mb-5 text-xl font-extrabold text-[#0B2960]">
                We Can Assist You To:
              </h3>

              <div className="space-y-3">
                {SUPPORT.map((item, index) => (
                  <div
                    key={item}
                    className="flex gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 rounded-xl border-l-4 border-orange-500 bg-white p-5 font-semibold leading-7 text-[#0B2960]">
                Our aim is to support you in analysing available options
                and choosing appropriate display racks for your business.
              </p>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                <Send className="h-4 w-4" />
                Simple Enquiry Process
              </span>

              <h3 className="mt-5 text-2xl font-extrabold text-[#0B2960]">
                Ordering Display Racks
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                To help us analyse your requirements and provide a quote,
                please share the following information:
              </p>

              <div className="mt-7 space-y-6">
                {ORDER_STEPS.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="relative">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2960] text-sm font-extrabold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {index !== ORDER_STEPS.length - 1 && (
                        <span className="absolute left-1/2 top-12 h-10 w-px -translate-x-1/2 bg-slate-200" />
                      )}
                    </div>

                    <div className="pb-3">
                      <h4 className="font-extrabold text-[#0B2960]">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={openDelhiQuotePopup}
                  className="group flex w-full items-center justify-between rounded-xl bg-orange-500 px-5 py-4 text-left font-bold text-white transition hover:bg-orange-600"
                >
                  Share Your Requirements
                  <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Display Rack Manufacturer in Delhi – FAQs"
            description="Find answers to common questions about display rack types, pricing, sizes, orders and delivery."
            center
          />

          <div className="mx-auto max-w-4xl space-y-3">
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
                      aria-controls={`delhi-faq-${index}`}
                      onClick={() =>
                        setOpenFaq(isOpen ? -1 : index)
                      }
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
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`delhi-faq-${index}`}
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
          FINAL CTA
      ===================================================== */}

      <section className="relative isolate overflow-hidden bg-[#071B42] py-16 sm:py-20">
        <div className="absolute -left-28 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-500/15 blur-3xl" />

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-300">
              <MessageCircle className="h-4 w-4" />
              Get In Touch
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Looking for a Display Rack Manufacturer in{" "}
              <span className="text-orange-400">Delhi?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">
              Contact Arya Insulation Pvt Ltd to discuss your display rack
              requirements. Share your business type, rack requirements,
              approximate dimensions and delivery destination to obtain a
              quote.
            </p>

            <p className="mt-5 font-semibold text-white">
              Let us discuss suitable display rack options for your business.
            </p>

            <div className="mt-9 flex justify-center">
              <ContactButtons dark large />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-sm text-blue-200">
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-400" />
                +91 8587901795
              </span>

              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-400" />
                Delhi, India
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Retail Display Rack Solutions
              </span>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

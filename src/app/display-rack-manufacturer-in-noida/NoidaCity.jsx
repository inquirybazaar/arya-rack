
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShoppingCart, Layers, Store, Apple, Shirt, Footprints,
  Pill, Smartphone, Sparkles, Cake, Phone, MessageCircle,
  ChevronDown, Check, Ruler, Boxes, Package, Weight,
  Palette, MapPin, ArrowRight, Send, ShieldCheck,
  CheckCircle2, Warehouse, MoveRight, MoveUpRight,
  User, Mail, MessageSquareText, Layers3, Building2,
  Truck, ClipboardCheck, LayoutGrid, Calculator
} from "lucide-react";

import Link from "next/link";
import Products from "@/components/Products";
import Popup from "@/components/Popup";

/* =====================================================
   CONTACT DETAILS
===================================================== */

const PHONE = "+918587901795";
const WHATSAPP = "918587901795";

const BRAND = {
  navy: "#0B2960",
  navyDeep: "#071B42",
  orange: "#F97316",
  blue: "#12469C",
  soft: "#F3F6FC",
};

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
   RACK CATEGORIES
===================================================== */

const RACK_TYPES = [
  {
    icon: ShoppingCart,
    title: "Supermarket Display Racks",
    short: "Organised shelving for supermarkets and retail stores.",
    text: "Supermarket display racks help organise packaged food, beverages, toiletries and general merchandise. Wall-mounted, central display and end-of-aisle units can be selected according to store layout, shelf depth and available aisle space.",
  },
  {
    icon: Layers,
    title: "Gondola Display Racks",
    short: "Single-sided and double-sided supermarket shelving.",
    text: "Gondola racks are widely used in supermarkets to display products on one or both sides. Single-sided units are generally positioned along walls, while double-sided racks are used in central aisles. Rack height, shelf depth and aisle clearance should be considered.",
  },
  {
    icon: Store,
    title: "Grocery & Kirana Shop Racks",
    short: "Space-efficient shelving for grocery businesses.",
    text: "Grocery and Kirana shop racks help arrange packaged food, toiletries, drinks and everyday products. Smaller stores can consider wall-mounted and corner display units, while larger stores may use a combination of wall and central racks.",
  },
  {
    icon: Building2,
    title: "Wall-Mounted & Departmental Store Racks",
    short: "Make effective use of available wall space.",
    text: "Wall-mounted display racks help businesses utilise vertical space without overcrowding the centre of the store. They can be used for groceries, packaged goods, office supplies and other merchandise. Rack height and shelf depth should suit the products being displayed.",
  },
  {
    icon: Apple,
    title: "Fruit & Vegetable Display Racks",
    short: "Practical arrangements for fresh produce.",
    text: "Fruit and vegetable racks help supermarkets and grocery stores categorise and present fresh produce. Product volume, customer accessibility, visibility and cleaning requirements should be considered when selecting suitable display arrangements.",
  },
  {
    icon: Shirt,
    title: "Garment & Clothing Display Racks",
    short: "Display solutions for garments and apparel.",
    text: "Clothing racks can be used to display shirts, trousers, dresses and saris. Hanging, circular and four-way display racks are among the options that can be considered according to the clothing range and available showroom space.",
  },
  {
    icon: Pill,
    title: "Pharmacy & Medical Store Racks",
    short: "Organised shelving for medicines and healthcare products.",
    text: "Pharmacy display racks help organise medicines, healthcare products and related merchandise. Product dimensions, rack height and shelf depth should be considered to plan convenient product arrangements.",
  },
  {
    icon: Footprints,
    title: "Footwear Display Racks",
    short: "Organised display systems for footwear retailers.",
    text: "Footwear racks help arrange shoes, sandals and slippers so customers can browse different styles and sizes. The number of display levels, available wall space and type of footwear should guide rack selection.",
  },
  {
    icon: Smartphone,
    title: "Mobile & Electronics Display Racks",
    short: "Display arrangements for electronic retail products.",
    text: "Mobile and electronics display units help retailers present mobile phones, electronic accessories and related products. Rack dimensions and design should be selected according to the size and presentation requirements of the products.",
  },
  {
    icon: Sparkles,
    title: "Cosmetics & Beauty Display Racks",
    short: "Organised presentation for beauty and personal care.",
    text: "Cosmetics racks help separate makeup, skincare and personal care products into convenient categories. Shelf space, product dimensions and the overall store layout should guide the selection of suitable display racks.",
  },
];

/* =====================================================
   CHOOSING DISPLAY RACKS
===================================================== */

const CHECKLIST = [
  {
    icon: Ruler,
    title: "Measure the Available Space",
    text: "Measure store walls, height and floor area. Consider doors, columns, billing counters and other features. For central gondola racks, leave sufficient aisle space for customers and staff to move comfortably.",
  },
  {
    icon: Boxes,
    title: "Decide What You Want to Display",
    text: "Choose rack configurations according to your products. Lightweight packaged goods may require different shelf arrangements from larger grocery items or heavier merchandise.",
  },
  {
    icon: Package,
    title: "Check Material & Finish",
    text: "Ask for information about material grade, thickness and surface finish. These specifications help you understand rack construction and compare different quotations.",
  },
  {
    icon: Weight,
    title: "Confirm the Load Capacity",
    text: "Check the specified load capacity of individual shelves and the complete rack before displaying heavier products.",
  },
  {
    icon: Layers,
    title: "Plan the Number of Shelves",
    text: "Determine the number of shelves and distance between them according to the height and size of your products. This is particularly important for supermarkets with different merchandise categories.",
  },
  {
    icon: Palette,
    title: "Consider Future Changes",
    text: "Your product range may change as your business develops. Discuss whether adjustable shelves or additional modular rack sections can accommodate future requirements.",
  },
];

/* =====================================================
   NOIDA SERVICE AREAS
===================================================== */

const AREAS = [
  "Sector 18",
  "Atta Market",
  "Sector 27",
  "Sector 50",
  "Sector 62",
  "Sector 63",
  "Sector 76",
  "Sector 104",
  "Sector 137",
  "Other Commercial Areas",
];

/* =====================================================
   DISPLAY RACK PRICE FACTORS
===================================================== */

const PRICE_FACTORS = [
  {
    icon: Package,
    title: "Material & Thickness",
    text: "Material grade and thickness influence rack construction and intended load capacity.",
  },
  {
    icon: Ruler,
    title: "Rack Dimensions",
    text: "Rack height, width and depth affect the material requirements and fabrication.",
  },
  {
    icon: Layers,
    title: "Number of Shelves",
    text: "The quantity, size and arrangement of shelves influence the overall quotation.",
  },
  {
    icon: Palette,
    title: "Surface Finish",
    text: "The selected paint or coating option may affect the final rack price.",
  },
  {
    icon: LayoutGrid,
    title: "Design Requirements",
    text: "Standard rack configurations and special design requirements can have different costs.",
  },
  {
    icon: Boxes,
    title: "Order Quantity",
    text: "The total number of rack units required can influence the quotation.",
  },
  {
    icon: Truck,
    title: "Delivery Location",
    text: "Transportation costs depend on the delivery address, order size and logistics arrangements.",
  },
];

/* =====================================================
   SUPPORT
===================================================== */

const SUPPORT = [
  "Discuss suitable rack categories for supermarkets, grocery shops and other retail businesses.",
  "Review rack dimensions, materials, shelf arrangements and load capacity.",
  "Evaluate store photographs or layout drawings to understand available space.",
  "Discuss product specifications, order quantities and delivery requirements.",
  "Review quotations, commercial terms and installation availability before ordering.",
];

/* =====================================================
   ORDER PROCESS
===================================================== */

const ORDER_STEPS = [
  {
    title: "Tell Us About Your Business",
    text: "Let us know whether you are setting up a supermarket, grocery shop, pharmacy, garment showroom or another retail business in Noida.",
  },
  {
    title: "Choose the Rack Categories",
    text: "Mention the display racks you require, such as supermarket, gondola, grocery, wall-mounted, clothing, footwear or pharmacy racks.",
  },
  {
    title: "Share Measurements & Quantity",
    text: "Provide approximate rack dimensions, store layout details and the number of units you are planning to purchase. Photographs of your store can also be useful.",
  },
  {
    title: "Discuss the Specifications",
    text: "Confirm the required materials, dimensions, shelf arrangements, surface finish and load capacity for the selected racks.",
  },
  {
    title: "Request a Quotation",
    text: "Share your delivery PIN code and quantity requirements to receive a quotation based on the selected specifications and applicable transportation charges.",
  },
];

/* =====================================================
   FAQS
===================================================== */

const FAQS = [
  {
    q: "Who is a display rack manufacturer in Noida?",
    a: "There are a number of display rack manufacturers and suppliers serving Noida, providing products such as supermarket, grocery and other retail display racks. Arya Insulation Pvt. Ltd. welcomes enquiries for different retail display rack requirements. Contact our team to discuss your requirements.",
  },
  {
    q: "Which display racks are best for a supermarket in Noida?",
    a: "Supermarkets generally use a range of display options, including double-sided gondola racks, wall-mounted racks and end-of-aisle display units. The appropriate options depend on store size, product types and planned supermarket aisle positions.",
  },
  {
    q: "What is the price of display racks in Noida?",
    a: "Prices vary according to rack type, materials, dimensions, number of shelves and load capacity, together with finish options and order size. Share your requirements to obtain quotations for specific products.",
  },
  {
    q: "Can I order customised supermarket racks?",
    a: "Customisation options may include rack size, shelf spacing and selected surface treatments, subject to manufacturer capabilities. Share details of your store and design to discuss the available options.",
  },
  {
    q: "Which racks are suitable for a small grocery shop?",
    a: "Wall-mounted display racks and smaller shelving units are often suitable for small grocery stores. Depending on available floor space, a combination of wall-mounted and selected central display racks may also be considered.",
  },
  {
    q: "What is the difference between single-sided and double-sided gondola racks?",
    a: "Single-sided gondola racks are typically positioned along store walls to display products on one side. Double-sided gondola racks are designed for central supermarket aisles and allow customers to view products from both sides.",
  },
  {
    q: "Do display rack manufacturers accept bulk orders?",
    a: "Many display rack suppliers accept large orders for supermarkets, retail chains and other business customers. Minimum order quantities vary according to the product and manufacturer. Contact us to confirm suitable order quantities.",
  },
  {
    q: "What information is required for a display rack quotation?",
    a: "Share details of the display rack types you require, approximate dimensions, order quantity and preferred materials. Also provide your delivery PIN code. Store photographs or layout drawings can further help us understand your requirements.",
  },
  {
    q: "Is delivery available across Noida?",
    a: "Delivery availability and costs depend on your exact location, product types and order size. Please provide your PIN code so the delivery arrangements can be checked.",
  },
  {
    q: "Is installation included with display rack orders?",
    a: "Installation availability and charges depend on the order and agreed services. Confirm whether installation support is included in the quotation before finalising your purchase.",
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
    </div>
  );
}

function ContactButtons({ onRequestQuote, dark = false }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition duration-300";

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onRequestQuote}
        className="group inline-flex items-center gap-3 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-[#EA580C]"
      >
        Request a Quote
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>

      <Link
        href="/contact-us"
        className={`${base} ${
          dark
            ? "border border-white/25 text-white hover:bg-white/10"
            : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white"
        }`}
      >
        Contact Us
      </Link>

      <a
        href={`tel:${PHONE}`}
        className={`${base} ${
          dark
            ? "border border-white/25 text-white hover:bg-white/10"
            : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white"
        }`}
      >
        <Phone size={16} />
        Call Us
      </a>

      <a
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${
          dark
            ? "border border-white/25 text-white hover:bg-white/10"
            : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white"
        }`}
      >
        <MessageCircle size={16} />
        WhatsApp
      </a>
    </div>
  );
}

/* =====================================================
   RACK CATEGORY CARD
===================================================== */

function RackCard({ item, index, shouldReduceMotion, onRequestQuote }) {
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

      <p className="mt-2 text-sm font-semibold text-[#F7931E]">
        {item.short}
      </p>

      <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
        {item.text}
      </p>

      <button
        type="button"
        onClick={onRequestQuote}
        className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-[#12469C] transition hover:text-[#F7931E]"
      >
        Enquire About This Rack
        <ArrowRight size={17} />
      </button>
    </motion.div>
  );
}

/* =====================================================
   PAGE
===================================================== */

export default function Noida() {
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
              Noida, Uttar Pradesh
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#10243F] sm:text-5xl lg:text-[3.55rem]">
              Display Rack Manufacturer &amp;{" "}
              <span className="text-[#F7931E]">
                Supplier in Noida
              </span>
            </h1>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F7931E]" />

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#52647A] sm:text-lg">
              Whether you are establishing a supermarket, grocery store
              or creating a new retail space in Noida, it is helpful to
              plan how you wish to display products before ordering
              display racks.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
              Suitable display racks can help organise stock while
              providing customers with good visibility of products.
              Grocery stores may require smaller wall-mounted units,
              whereas supermarkets may utilise gondola and central
              display racks.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
              Arya Insulation Pvt. Ltd. welcomes enquiries for
              supermarket, gondola, grocery, clothing and other retail
              display rack requirements.
            </p>

            <div className="mt-8">
              <ContactButtons
                dark
                onRequestQuote={openQuotePopup}
              />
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
                  Noida Display Rack Enquiry
                </span>

                <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#10243F] sm:text-3xl">
                  Get a Quick{" "}
                  <span className="text-[#F7931E]">Quotation</span>
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Share your rack requirements and store details to
                  discuss suitable options.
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
                    placeholder="Noida sector / delivery PIN code"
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
          02. DISPLAY RACK CATEGORIES
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Display Rack Categories"
            title="Retail Display Racks for Shops and Businesses in Noida"
            description="Different retail businesses have different display requirements. A supermarket may need gondola and central racks, whereas a pharmacy or local grocery store may require a different shelving arrangement. Explore the display rack categories that may be suitable for your business."
          />

          <motion.div
            variants={stagger}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {RACK_TYPES.map((item, index) => (
              <RackCard
                key={item.title}
                item={item}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
                onRequestQuote={openQuotePopup}
              />
            ))}
          </motion.div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#F3F6FC] p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-xl font-extrabold text-[#0B2960]">
                Planning a New Retail Store in Noida?
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Share your product categories, store measurements and
                estimated rack quantity with our team.
              </p>
            </div>

            <button
              onClick={openQuotePopup}
              type="button"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#F7931E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#E77F0B]"
            >
              Request a Quotation
              <ArrowRight size={17} />
            </button>
          </div>
        </Container>
      </section>

      {/* =====================================================
          03. PRODUCTS
      ====================================================== */}

      <Products />

      {/* =====================================================
          04. CHOOSING THE RIGHT RACKS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#12469C]/[0.05] blur-3xl" />

        <Container>
          <SectionHeading
            eyebrow="Planning Guide"
            title="Choosing the Right Display Racks for Your Noida Store"
            description="A rack that looks suitable in a product catalogue may not fit your retail space. Before placing an order, evaluate your store measurements, products and shelving requirements."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST.map(({ icon: Icon, title, text }, index) => (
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

                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                  {text}
                </p>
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
                  Providing business details and a simple drawing or
                  photograph of your retail space can help us understand
                  your display rack requirements.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          05. NOIDA SERVICE AREAS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#0B2960] py-16 sm:py-20">
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <Container className="relative">
          <SectionHeading
            eyebrow="Noida Service Areas"
            title="Display Rack Supplier Serving Different Areas of Noida"
            description="Different commercial areas in Noida have different types of retail establishments, from neighbourhood shops and showrooms to supermarkets and larger departmental stores. We welcome enquiries for display rack requirements across Noida."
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
                  <MapPin size={16} />
                </span>
                {area}
              </motion.div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm leading-8 text-blue-100 sm:text-base">
              Whether you are establishing new retail space, such as a
              grocery store, or upgrading display racks at your existing
              retail business, provide your location and requirements
              so we can discuss suitable display rack options.
            </p>

            <p className="mt-4 text-sm leading-8 text-blue-100 sm:text-base">
              Customers from other cities across India can also enquire.
              Delivery arrangements and costs will depend on the
              destination and order size.
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================
          06. DISPLAY RACK PRICE FACTORS
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Display Rack Pricing"
            title="What Determines the Price of Display Racks in Noida?"
            description="Similar-looking display racks may have different quotations because pricing depends on several specifications, not just external dimensions. Consider these factors when comparing display rack prices."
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

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {text}
                </p>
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
                  Share your rack type, dimensions, quantity and
                  delivery location to discuss a quotation based on
                  your requirements.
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
          07. HOW TO ORDER
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Simple Enquiry Process"
            title="How to Order Display Racks for Your Business"
            description="Getting started does not require a complicated process. A few basic details about your retail business and display requirements are enough to begin discussing your order."
          />

          <div className="relative mx-auto max-w-5xl">
            <div className="absolute bottom-10 left-6 top-10 hidden w-px border-l-2 border-dashed border-[#12469C]/20 sm:block" />

            <div className="space-y-5">
              {ORDER_STEPS.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
                  whileInView={shouldReduceMotion ? {} : { opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="group relative flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-orange-200 hover:shadow-lg sm:p-7"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#12469C] text-sm font-extrabold text-white transition group-hover:bg-[#F7931E]">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-extrabold text-[#10243F]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {step.text}
                    </p>
                  </div>

                  <MoveRight className="hidden shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-[#F7931E] sm:block" />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={openQuotePopup}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#F7931E] px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-[#E77F0B]"
            >
              Request a Display Rack Quotation
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
          </div>
        </Container>
      </section>

      {/* =====================================================
          08. WHY WORK WITH ARYA
      ====================================================== */}

      <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Why Arya Insulation"
            title="Discuss Your Display Rack Requirements With Our Team"
            description="Choosing display racks becomes easier when you have clear information about the available products and their specifications. Arya Insulation Pvt Ltd welcomes enquiries for supermarket, grocery and other retail display applications."
          />

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

            {/* LEFT */}

            <div className="relative overflow-hidden rounded-[28px] bg-[#102D60] p-6 shadow-xl sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                  How We Can Help
                </span>

                <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
                  We Can Assist You With:
                </h3>

                <p className="mt-3 text-sm leading-7 text-blue-100">
                  Get guidance in exploring display rack options that
                  suit your retail space, products and business
                  requirements.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {SUPPORT.map((item, index) => (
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

                      <p className="text-sm leading-7 text-blue-50">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                <ShieldCheck size={16} />
                Before Finalising an Order
              </span>

              <h3 className="mt-5 text-2xl font-extrabold text-[#10243F] sm:text-3xl">
                Review Your Rack Specifications
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Make sure you have reviewed the following details
                before confirming your display rack order:
              </p>

              <div className="mt-8 space-y-5">
                {[
                  "Rack dimensions and material specifications.",
                  "Shelf count and specified load capacity.",
                  "Available colours and surface finishes.",
                  "Order quantity and applicable commercial terms.",
                  "Delivery arrangements and installation availability.",
                ].map((item, index) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FC] text-[#12469C]">
                      <Check size={17} />
                    </span>

                    <p className="pt-1 text-sm leading-7 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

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
          09. ADDITIONAL NOIDA CTA
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#0B2960] py-14 sm:py-16">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                Retail Space Planning
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Planning a New Retail Store in Noida?
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-8 text-blue-100 sm:text-base">
                Obtain accurate measurements and clearly define your
                product requirements before selecting display racks.
                Whether you need supermarket gondola, grocery, clothing
                or pharmacy display racks, share your business details
                and estimated rack quantity with our team.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:flex-col">
              <button
                type="button"
                onClick={openQuotePopup}
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#F7931E] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#E77F0B]"
              >
                Request a Quotation
                <ArrowRight size={18} />
              </button>

              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/25 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={18} />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          10. FAQ SECTION
      ====================================================== */}

      <section className="bg-[#F8FAFD] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Display Rack Manufacturer in Noida – FAQs"
            description="Find answers to common questions about display rack categories, pricing, customisation, order quantities and delivery in Noida."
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
                      aria-controls={`noida-faq-${index}`}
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
                      id={`noida-faq-${index}`}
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
          11. FINAL CTA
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
                  Let's Connect
                </span>
              </div>

              <h2 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#10243F] sm:text-4xl lg:text-5xl">
                Looking for a Display Rack Manufacturer in{" "}
                <span className="text-[#12469C]">Noida?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Get in touch with Arya Insulation Pvt Ltd to discuss
                supermarket, gondola, grocery, clothing, pharmacy and
                other retail display rack requirements. Share your
                approximate dimensions, order quantity and Noida
                delivery address to discuss suitable options and
                obtain a quotation.
              </p>

              <p className="mt-4 text-sm font-semibold text-[#10243F] sm:text-base">
                Request a Quotation | Call Our Team | WhatsApp Enquiry
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={openQuotePopup}
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#12469C] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#12469C]/20 transition hover:-translate-y-1 hover:bg-[#0A347B]"
                >
                  Get a Free Quote
                  <MoveUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#12469C]/20 px-7 py-4 text-sm font-bold text-[#12469C] transition hover:bg-[#12469C] hover:text-white"
                >
                  <Phone size={17} />
                  Call Our Team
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
        place="Noida"
      />

    </main>
  );
}

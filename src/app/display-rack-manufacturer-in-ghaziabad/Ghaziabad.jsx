"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShoppingCart, Layers, Store, Apple, Shirt, Footprints,
  Pill, Smartphone, Sparkles, Cake, Phone, MessageCircle,
  ChevronDown, Check, Ruler, Boxes, Package, Weight,
  Palette, MapPin, ArrowRight, ShieldCheck, MoveRight,
  MoveUpRight, User, Mail, MessageSquareText, Layers3,
  Building2, Truck, ClipboardCheck, Calculator,
  SlidersHorizontal, LayoutDashboard, FileText, ListChecks,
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
    short: "Organised shelving for food, drinks and home items.",
    paras: [
      "Supermarkets sell a range of goods such as food, drinks and items for both home and personal use. An organised system can be used to help manage these goods.",
      "Display shelving can be fixed to walls and/or stand alone – again dependent on both the amount of space available within a supermarket and the type of goods being sold.",
      "Within larger supermarkets, a combination of shelving can be used to form dedicated areas for selling different types of goods such as groceries, and further FMCG and home items.",
    ],
    cta: "Explore Supermarket Display Racks",
  },
  {
    icon: Layers,
    title: "Gondola Display Racks",
    short: "Freestanding units for one or both sides.",
    paras: [
      "Retailers use gondola display racks in both supermarkets and department stores. Their freestanding design allows retailers to display products on one or both sides of a unit.",
      "Double sided gondolas are frequently used in the centre of store aisles.",
      "When choosing gondola shelving, you should take into account the height of the unit, depth of shelves and how much space is needed for shoppers to walk around. This is especially important when designing a new supermarket.",
    ],
    cta: "Explore Gondola Display Racks",
  },
  {
    icon: Store,
    title: "Grocery Store and Kirana Shop Racks",
    short: "Categorise goods and keep popular items within reach.",
    paras: [
      "Many grocery stores need to organise a wide range of goods within their premises. Examples of goods include; snacks, food, toiletries and drinks – to name but a few.",
      "Display units can be used to help to categorise goods. They also ensure that popular items remain easily available for customers.",
      "For smaller stores, wall displays are often a good solution. Larger stores may wish to use both wall and stand-alone displays.",
    ],
    cta: "Explore Grocery Store Display Racks",
  },
  {
    icon: Building2,
    title: "Wall-Mounted Display Racks",
    short: "Make good use of the walls when space is restricted.",
    paras: [
      "When space is restricted, making good use of the walls can be very useful.",
      "Wall mounted units can be used to provide extra storage for stores – without having to put too many displays in the centre of a shop.",
      "They can be considered for grocery outlets, pharmacies, stationery shops, mobile stores and other retail businesses. Check the wall dimensions, mounting requirements and intended shelf load before finalising the design.",
    ],
    cta: "Explore Wall-Mounted Racks",
  },
  {
    icon: Apple,
    title: "Fruit and Vegetable Display Racks",
    short: "Easy to see, select and access fresh produce.",
    paras: [
      "Fresh produce should be easy for customers to see, select and access. An organised arrangement also helps separate different varieties.",
      "Fruit and vegetable display racks are used in supermarkets and grocery outlets for displaying fresh produce.",
      "The rack configuration should suit the type of products, their sizes, the available display area and cleaning requirements.",
    ],
    cta: "Explore Fruit and Vegetable Racks",
  },
  {
    icon: Shirt,
    title: "Garment and Clothing Display Racks",
    short: "Clothes rails, circular and multi-directional displays.",
    paras: [
      "Stores require a method to display clothing so that customers can easily view a range of items.",
      "Garment displays can be used to display a variety of clothing including shirts, pants, dresses and saris (amongst other items). Appropriate displays could include clothes rails, circular displays and multi-directional clothes displays.",
      "Suitable quantities and positions of displays should allow customers to walk around within a store.",
    ],
    cta: "Explore Garment Display Racks",
  },
  {
    icon: Footprints,
    title: "Footwear Display Racks",
    short: "Make different shoe styles and sizes easy to view.",
    paras: [
      "Footwear shops need shelving that makes different shoe styles and sizes easy to view.",
      "Footwear display racks help arrange shoes, sandals and slippers while making better use of the available wall or floor space.",
      "Before choosing a configuration, consider the number of pairs you want to display, shelf spacing and the size of the showroom.",
    ],
    cta: "Explore Footwear Display Racks",
  },
  {
    icon: Pill,
    title: "Pharmacy and Medical Store Racks",
    short: "Orderly shelves with easy access to products.",
    paras: [
      "Medical stores carry a range of items such as drugs, health related goods and beauty items.",
      "Appropriately designed shelves assist in maintaining order and allow for easy access to products.",
      "Pharmacies should choose display units which fit the size of products and match the space available – either on walls and/or on the floor.",
    ],
    cta: "Explore Pharmacy Display Racks",
  },
  {
    icon: Smartphone,
    title: "Mobile and Electronics Display Racks",
    short: "Arrangements for phones, chargers and accessories.",
    paras: [
      "Mobile shops and electronics showrooms need suitable arrangements for phones, chargers, accessories and other electronic products.",
      "The right display configuration should make products easy to view without taking up unnecessary showroom space.",
      "Consider the product dimensions, display height and number of items you intend to showcase.",
    ],
    cta: "Explore Mobile and Electronics Racks",
  },
  {
    icon: Sparkles,
    title: "Cosmetics and Beauty Display Racks",
    short: "Arrange makeup, skincare and personal care by category.",
    paras: [
      "Cosmetics shops stock different types of products, including makeup, skincare and personal care essentials.",
      "Cosmetics display racks help arrange these products by category and make it easier for customers to explore the available collections.",
      "Select the shelf dimensions and arrangement according to the size of the products and the space available in your store.",
    ],
    cta: "Explore Cosmetics Display Racks",
  },
  {
    icon: Cake,
    title: "Bakery and Confectionery Display Racks",
    short: "Display cabinets for packaged bakery and sweet products.",
    paras: [
      "Display Racks can be used to display items for sale.",
      "A variety of items can be displayed using display cabinets – for example bakery (packaged) and sweet products. Appropriate consideration should be given to both the dimensions of items and suitable conditions for storing them – alongside ensuring that they are kept in hygienic conditions.",
    ],
    cta: "Explore Bakery Display Racks",
  },
];

/* =====================================================
   HOW TO SELECT THE RIGHT DISPLAY RACKS
===================================================== */

const CHECKLIST = [
  {
    icon: Ruler,
    title: "Measure the Available Store Space",
    paras: [
      "Measure the size of your store (length, width and height). Also identify key items such as doors, columns and shelving.",
      "If installing centre gondola shelving then also check aisle widths – allowing customers sufficient space to walk around and look at goods.",
    ],
  },
  {
    icon: Boxes,
    title: "Consider the Products You Sell",
    paras: [
      "Different products need different shelf arrangements. Packaged grocery items, large household products, footwear and garments should not all be displayed using the same configuration.",
      "Think about the product dimensions and the number of items you want to keep on each shelf.",
    ],
  },
  {
    icon: Package,
    title: "Check the Material and Construction",
    paras: [
      "Ask for information about the material, sheet thickness, frame construction and surface finish.",
      "These specifications help you understand the rack's construction and compare different products more accurately.",
    ],
  },
  {
    icon: Weight,
    title: "Confirm the Load Capacity",
    paras: [
      "Every rack has a specified load capacity. Check the permitted load for individual shelves as well as the complete unit before placing heavier products.",
      "Do not rely on appearance alone when comparing the strength of two racks.",
    ],
  },
  {
    icon: SlidersHorizontal,
    title: "Decide the Shelf Arrangement",
    paras: [
      "Consider how many shelves you need, the distance between them and whether adjustable shelf positions are available.",
      "This is particularly useful for businesses that stock products of different sizes.",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Plan the Display Layout",
    paras: [
      "Consider what items will go on display at key areas such as the front of store, till point and key sections. Thoughtfully organised displays can help customers to easily find their way around your store.",
    ],
  },
];

/* =====================================================
   GHAZIABAD SERVICE AREAS
===================================================== */

const AREAS = [
  "Indirapuram",
  "Vaishali",
  "Vasundhara",
  "Sahibabad",
  "Kaushambi",
  "Raj Nagar",
  "Raj Nagar Extension",
  "Kavi Nagar",
  "Shastri Nagar",
  "Crossings Republik",
  "Mohan Nagar",
  "Govindpuram",
];

/* =====================================================
   COST FACTORS
===================================================== */

const PRICE_FACTORS = [
  {
    icon: Package,
    title: "Material and Thickness",
    text: "The type of material and thickness used in construction affect the specifications of the rack.",
  },
  {
    icon: Ruler,
    title: "Rack Dimensions",
    text: "Height, width and depth influence the material requirement and overall design.",
  },
  {
    icon: Layers,
    title: "Number of Shelves",
    text: "The quantity, dimensions and arrangement of shelves affect the total cost.",
  },
  {
    icon: Weight,
    title: "Load Capacity",
    text: "The required load-bearing capacity needs to be considered while selecting the rack structure.",
  },
  {
    icon: Palette,
    title: "Surface Finish",
    text: "The selected colour and coating or finishing options may affect the quotation.",
  },
  {
    icon: Boxes,
    title: "Order Quantity",
    text: "The number of units required for your shop or commercial project can influence the commercial terms.",
  },
  {
    icon: Truck,
    title: "Transportation",
    text: "Delivery costs depend on the destination, order size and transportation arrangements.",
  },
];

/* =====================================================
   WHAT TO CHECK BEFORE ORDERING
===================================================== */

const BEFORE_ORDER = [
  "Material specification and thickness.",
  "Rack height, width and depth.",
  "Number of shelves and shelf spacing.",
  "Load capacity per shelf.",
  "Colour and finishing options.",
  "Quantity and applicable pricing.",
  "Packing and transportation arrangements.",
  "Manufacturing and delivery timelines.",
  "Installation availability, where required.",
];

/* =====================================================
   HOW TO REQUEST A QUOTATION
===================================================== */

const ORDER_STEPS = [
  {
    title: "Share Your Business Type",
    text: "Tell us whether you are setting up a supermarket, grocery shop, pharmacy, garment showroom or another type of retail business.",
  },
  {
    title: "Choose the Rack Category",
    text: "Mention whether you need gondola racks, wall shelving, grocery racks, garment stands or other display units.",
  },
  {
    title: "Provide Quantity and Measurements",
    text: "Share the approximate number of racks and their required dimensions. If available, include a store layout or photographs.",
  },
  {
    title: "Confirm Product Specifications",
    text: "Discuss the material, shelf arrangement, finish and load capacity required for your application.",
  },
  {
    title: "Share Your Delivery PIN Code",
    text: "Provide your Ghaziabad location so that transportation arrangements can be checked.",
  },
  {
    title: "Review the Quotation",
    text: "Go through the complete product specifications, quantity, pricing and applicable commercial terms before confirming your order.",
  },
];

/* =====================================================
   FAQS
===================================================== */

const FAQS = [
  {
    q: "Who is a display rack manufacturer in Ghaziabad?",
    a: "There are numerous companies providing display shelving for use in stores (including supermarkets, convenience stores, drug stores and more). Evaluate different companies based on their product range – and check both images of products and price quotes.",
  },
  {
    q: "Which display racks are suitable for supermarkets?",
    a: "Supermarkets often use gondolas, and various types of fixed shelves together with central and dedicated displays. Appropriate options will depend on both the size of a supermarket and the range of goods available for sale – plus the design of the shopping area.",
  },
  {
    q: "What is the price of display racks in Ghaziabad?",
    a: "Prices depend on the type of rack, dimensions, material, sheet thickness, shelf count, load capacity and order quantity. Share your specifications to request a quotation.",
  },
  {
    q: "Can I get customised display racks for my shop?",
    a: "Customisation can be tailored to suit products (where possible). Details such as rack size, shelving and colour can be personalised. Please provide details (or refer to a design) to establish what can be customised.",
  },
  {
    q: "Which racks are suitable for a small grocery shop?",
    a: "Wall-mounted shelving and compact freestanding racks are commonly considered for smaller grocery shops. The final arrangement should leave enough space for customers and staff to move around.",
  },
  {
    q: "What is the difference between a wall rack and a gondola rack?",
    a: "Wall mounted racks are mounted on a wall and utilise space around the walls. Gondola racks are usually self supporting and can offer storage space on one or both sides.",
  },
  {
    q: "Are display racks available for bulk orders?",
    a: "Bulk order availability and minimum order quantities depend on the product category and manufacturing requirements. Share your expected quantity to confirm the applicable terms.",
  },
  {
    q: "What details are required for a quotation?",
    a: "Provide the rack type, approximate dimensions, required quantity, preferred finish and delivery PIN code. Photographs or a store layout can also help clarify your requirements.",
  },
  {
    q: "Do you supply display racks to Indirapuram, Vaishali and Sahibabad?",
    a: "Enquiries from different Ghaziabad locations are welcome. Share your exact sector or PIN code to confirm delivery feasibility and applicable transportation charges.",
  },
  {
    q: "Can I order different rack categories for one shop?",
    a: "You can enquire about multiple display rack categories for a single shop or commercial project. The available designs, specifications and quantities should be confirmed before placing the order.",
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
  extra2,
  center = false,
  light = false,
}) {
  const textCls = light ? "text-white" : "text-slate-600";

  return (
    <div className={`mb-12 max-w-7xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
            light
              ? "bg-black text-orange-300 ring-1 ring-white/15"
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
        <p className={`mt-5 text-base leading-8 sm:text-lg ${textCls}`}>
          {description}
        </p>
      )}

      {extra && (
        <p className={`mt-3 text-base leading-8 sm:text-lg ${textCls}`}>
          {extra}
        </p>
      )}

      {extra2 && (
        <p className={`mt-3 text-base leading-8 sm:text-lg ${textCls}`}>
          {extra2}
        </p>
      )}
    </div>
  );
}

function ContactButtons({ onRequestQuote, dark = false }) {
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
        Request a Quotation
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

export default function Ghaziabad() {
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
              Ghaziabad, Uttar Pradesh
            </span>

            <h1 className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#10243F] sm:text-5xl lg:text-[3.55rem]">
              Display Rack Manufacturer in{" "}
              <span className="text-[#F7931E]">Ghaziabad</span>
            </h1>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F7931E]" />

            <p className="mt-7 max-w-2xl text-base leading-8 !text-white  sm:text-lg">
              Do you wish to open a supermarket and/or improve an existing
              retail outlet in Ghaziabad? Consider how you would like to
              present and organise your stock for sale.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#0b1f3a] sm:text-base">
              Suitable display racks allow for efficient organisation of goods
              for sale. Depending on the size of your business (for example –
              small grocery store, or supermarket) you may need various types
              of display such as wall mounted shelving, and/or central gondola
              and check-out displays.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#0b1f3a] sm:text-base">
              Arya Insulation Pvt. Ltd provide a wide variety of display racks
              to meet diverse retail and business needs. We supply
              supermarket, gondola, grocery, clothing and shoe display amongst
              other retail display solutions.
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#0b1f3a] sm:text-base">
              When researching potential Display Rack Manufacturers in
              Ghaziabad, consider factors such as size, type of material and
              purpose of displays – to ensure that you select display racks
              which are appropriate for your business (rather than purchasing
              unsuitable displays). Please provide details of the items you
              wish to display along with the number of displays required and
              location for delivery. We can then advise you on the options
              available and assist you to obtain a price quotation.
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
                  Ghaziabad Display Rack Enquiry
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
                    placeholder="Ghaziabad area / delivery PIN code"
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

                <p className="text-center text-xs text-black">
                  Share your requirements and our team will get in touch.
                </p>
              </form>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* =====================================================
          02. DISPLAY RACK OPTIONS
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Display Rack Categories"
            title="Display Rack Options for Shops and Supermarkets in Ghaziabad"
            description="Different types of retail stores require different types of store racking – depending on what is for sale and the size of the store."
            extra="Well arranged shelving is key for stores selling general goods. Stores selling clothes require rails to hang items on. Pharmacies require easily managed shelving to allow for various sections to be separated."
            extra2="Below are the types of racking available:"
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
          04. HOW TO SELECT THE RIGHT DISPLAY RACKS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#12469C]/[0.05] blur-3xl" />

        <Container>
          <SectionHeading
            eyebrow="Planning Guide"
            title="How to Select the Right Display Racks for Your Ghaziabad Shop"
            description="Choosing display racks based only on pictures may cause issues later. A unit can appear appropriate online but prove to be overly deep, too short, or inconvenient for the items you sell."
            extra="Before asking for a quote, think about these things."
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
                  If you have details of (for example) your store layout – or
                  approximate dimensions – please provide these when placing
                  orders with us.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          05. GHAZIABAD SERVICE AREAS
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#0B2960] py-16 sm:py-20">
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <Container className="relative">
          <SectionHeading
            eyebrow="Ghaziabad Service Areas"
            title="Display Rack Enquiries Across Ghaziabad"
            description="Ghaziabad has a mix of neighbourhood shops, commercial markets, supermarkets and retail showrooms. Their shelving requirements can vary considerably depending on the size of the business and the type of merchandise being sold."
            extra="We welcome enquiries from businesses in different parts of Ghaziabad, including:"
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
            <p className="text-sm leading-8 text-white sm:text-base">
              Whether you are planning a small grocery outlet in a residential
              area or arranging shelving for a larger commercial store, share
              your exact location and product requirements.
            </p>

            <p className="mt-4 text-sm leading-8 text-white sm:text-base">
              Delivery feasibility, transportation costs and other
              arrangements should be confirmed according to the destination PIN
              code and order quantity.
            </p>
          </div>
        </Container>
      </section>

      {/* =====================================================
          06. COST OF DISPLAY RACKS
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Display Rack Pricing"
            title="What Is the Cost of Display Racks in Ghaziabad?"
            description="The price of a rack depends on its construction and specifications. A simple wall-mounted unit and a double-sided supermarket display rack have different material and fabrication requirements."
            extra="When comparing quotations, look beyond the final price and check the following details."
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
                  For a more accurate quotation, share the rack type,
                  approximate dimensions, quantity and delivery location. A
                  photograph of your preferred design can also help explain
                  what you need.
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
          07. WHAT TO CHECK BEFORE PLACING YOUR ORDER
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#F7931E]/[0.08] blur-3xl" />

        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            {/* LEFT */}
            <div className="lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Order Checklist"
                title="What to Check Before Placing Your Display Rack Order"
                description="Once you have shortlisted a supplier, take a moment to review the actual product details."
              />

              <p className="-mt-6 mb-8 text-base leading-8 text-slate-600">
                This information helps avoid confusion after the order has been
                confirmed. It is also useful when comparing quotations from
                different suppliers.
              </p>

              <ContactButtons onRequestQuote={openQuotePopup} />
            </div>

            {/* RIGHT */}
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                <ListChecks size={16} />
                Make Sure You Have Clarity On
              </span>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {BEFORE_ORDER.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                    whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-4 transition hover:border-orange-200 hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF4FC] text-[#12469C]">
                      <Check size={17} />
                    </span>

                    <p className="pt-1 text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* =====================================================
          08. HOW TO REQUEST A QUOTATION
      ====================================================== */}

      <section className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Simple Enquiry Process"
            title="How to Request a Display Rack Quotation"
            description="You do not need a detailed technical drawing to make an initial enquiry. A few basic details are enough to start the discussion."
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
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F7931E]">
                      Step {index + 1}
                    </p>

                    <h3 className="mt-1 text-lg font-extrabold text-[#10243F]">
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
              Request a Quotation
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </button>
          </div>
        </Container>
      </section>

      {/* =====================================================
          09. WHY CONSIDER ARYA INSULATION
      ====================================================== */}

      <section className="relative isolate overflow-hidden bg-[#F3F6FC] py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />

        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Why Arya Insulation"
            title="Why Consider Arya Insulation for Display Rack Requirements?"
            description="Before ordering display shelving, it is good practice to ascertain which products you require."
          />

          <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            {/* LEFT */}

            <div className="relative overflow-hidden rounded-[28px] bg-[#102D60] p-6 shadow-xl sm:p-9">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                  Our Range
                </span>

                <h3 className="mt-5 text-2xl font-extrabold !text-white sm:text-3xl">
                  Display Shelving for Many Types of Business
                </h3>

                <p className="mt-4 text-sm leading-8 !text-white sm:text-base">
                  Arya Insulation Pvt. Ltd. provide a range of display shelving
                  to meet the needs of many types of business including;
                  supermarkets, convenience stores, clothing shops, drug stores
                  and more.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: ShoppingCart, label: "Supermarkets" },
                    { icon: Store, label: "Convenience stores" },
                    { icon: Shirt, label: "Clothing shops" },
                    { icon: Pill, label: "Drug stores" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-white">
                        <Icon size={17} />
                      </span>

                      <p className="text-sm font-semibold !text-blue-50">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                <ShieldCheck size={16} />
                When You Talk to Us
              </span>

              <div className="mt-7 flex-1 space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FC] text-[#12469C]">
                    <Building2 size={19} />
                  </span>

                  <p className="text-sm leading-7 text-slate-600">
                    Whilst talking to us please feel free to give details of
                    your premises (for example – size), together with
                    information regarding the types of goods that will be
                    displayed and how much you intend to order.
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FC] text-[#12469C]">
                    <FileText size={19} />
                  </span>

                  <p className="text-sm leading-7 text-slate-600">
                    Prior to ordering please examine details relating to the
                    size, construction, number of shelves, maximum weight and
                    delivery information for the products.
                  </p>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF4FC] text-[#12469C]">
                    <Check size={19} />
                  </span>

                  <p className="text-sm leading-7 text-slate-600">
                    We can then assist you further with regards to your display
                    shelving requirements.
                  </p>
                </div>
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
          10. FAQ SECTION
      ====================================================== */}

      <section className="bg-[#F8FAFD] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="FAQs - Display Racks Manufacturer"
            description="Find answers to common questions about display racks in Ghaziabad."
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
                      aria-controls={`ghaziabad-faq-${index}`}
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
                      id={`ghaziabad-faq-${index}`}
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
                  Contact Arya Insulation Pvt. Ltd.
                </span>
              </div>

              <h2 className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#10243F] sm:text-4xl lg:text-5xl">
                Looking for a Display Rack Manufacturer in{" "}
                <span className="text-[#12469C]">Ghaziabad?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Whether you are opening a new grocery store, planning
                supermarket shelving or replacing old display units, it helps
                to finalise the rack requirements before you place an order.
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Arya Insulation Pvt. Ltd. welcomes enquiries for supermarket
                display racks, gondola shelving, grocery racks, garment
                displays and other retail display categories.
              </p>

              <p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-slate-600 sm:text-base">
                Tell us about your store, the products you want to display, the
                number of racks required and your delivery location. Our team
                can discuss the available options and help you request a
                quotation.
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

                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center gap-3 rounded-xl border border-[#12469C]/20 px-7 py-4 text-sm font-bold text-[#12469C] transition hover:bg-[#12469C] hover:text-white"
                >
                  <Phone size={17} />
                  Call Our Team
                </a>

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
        place="Ghaziabad"
      />
    </main>
  );
}
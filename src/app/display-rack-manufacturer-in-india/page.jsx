"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    MapPin,
    MessageCircle,
    CheckCircle2,
    Lightbulb,
    User,
    Phone,
    Mail,
    Layers3,
    MessageSquareText,
} from "lucide-react";
import Products from "@/components/Products";
import Categories from "@/components/Categories";
import Industries from "@/components/Industries";
import Popup from "@/components/Popup";
/* ------------------------------------------------------------------
   Display Rack Manufacturer in India
   Arya Insulation Pvt. Ltd. | React + Tailwind (Next.js compatible)

   Colors
   - Primary dark blue : #0B2A4A (navy-900), #123A66 (navy-700)
   - Accent orange     : #F57C1F  (used small: buttons, rules, step numbers)

   Meta (set these in your Next.js metadata / <Head>):
   title:       Display Rack Manufacturer in India | Custom Rack Solutions
   description: Find a display rack manufacturer in India for supermarket,
                gondola and retail shelving. Explore rack options for your
                store and request a quotation.
   canonical:   https://displayrackmanufacturer.co.in/display-rack-manufacturer-in-india/
------------------------------------------------------------------- */

const BASE = "https://displayrackmanufacturer.co.in";
const QUOTE_URL = `${BASE}/contact-us`;
const WHATSAPP_URL = "https://wa.me/918587901795";
const PHONE_URL = "tel:+91XXXXXXXXXX"; // TODO: add phone number

const C = {
    navy: "#0B2A4A",
    navy2: "#123A66",
    navy3: "#1B4D82",
    orange: "#F57C1F",
    ink: "#10233A",
    soft: "#F3F6FA",
    line: "#DCE4EE",
};


const CATEGORY_CONTENT = [
  {
    title: "Supermarket Display Racks",
    image: "/supermarket.webp",
    imageAlt: "Supermarket display racks for organizing groceries, food products and daily essentials in retail stores.",
    description: [
      "Well-organised supermarkets make shopping easier for customers while helping store owners manage their merchandise efficiently.",
      "Supermarket display racks are suitable for arranging food products, toiletries, household essentials and general merchandise. Depending on the store layout, retailers can choose wall-mounted shelving and middle-aisle display units.",
      "Whether you are setting up a new supermarket or renovating an existing store, suitable shelving solutions can help maximise available space and improve product visibility."
    ],
    href: "/supermarket-grocery-display-racks",
    buttonText: "Explore Supermarket Display Racks"
  },
  {
    title: "Gondola Display Racks",
    image: "/supermarket.webp",
    imageAlt: "Gondola display racks for organised product presentation in supermarket and grocery store aisles.",
    description: [
      "Gondola display racks are widely used in supermarkets, grocery stores and departmental stores to organise products across shopping aisles.",
      "Available in single-sided and double-sided configurations, these racks provide practical display space while keeping merchandise visible and accessible.",
      "The right gondola rack configuration depends on your store layout, product range and available floor space."
    ],
    href: "/corner-gondola-display-rack",
    buttonText: "Explore Gondola Racks"
  },
  {
    title: "Grocery Store Display Racks",
    image: "/supermarket.webp",
    imageAlt: "Grocery store display racks for arranging packaged food, household products and daily essentials.",
    description: [
      "Grocery stores require organised shelving to display different food and non-food products in an accessible manner.",
      "Grocery display racks can be planned according to product categories, packaging sizes, store dimensions and customer movement.",
      "Suitable shelving solutions help kirana stores, supermarkets and departmental stores maintain an organised shopping environment."
    ],
    href: "/supermarket-grocery-display-racks",
    buttonText: "Explore Grocery Store Racks"
  },
  {
    title: "Fruit and Vegetable Display Racks",
    image: "/fruit-vegetable.webp",
    imageAlt: "Fruit and vegetable display racks for organised fresh produce presentation in supermarkets and retail stores.",
    description: [
      "Fresh produce should be displayed in a way that allows customers to view and select fruits and vegetables conveniently.",
      "Fruit and vegetable display racks help retailers organise different produce categories while making efficient use of available floor space.",
      "When selecting suitable racks, consider product dimensions, display capacity, accessibility and the overall store layout."
    ],
    href: "/fruit-vegetable-display-racks",
    buttonText: "Explore Fruit and Vegetable Racks"
  },
  {
    title: "Garment and Clothing Display Racks",
    image: "/clothes.webp",
    imageAlt: "Garment and clothing display racks for organising shirts, trousers, dresses and other apparel in showrooms.",
    description: [
      "An organised clothing showroom makes it easier for customers to browse different garments and collections.",
      "Garment display racks are suitable for shirts, trousers, dresses, sarees and other apparel. Depending on showroom requirements, businesses can consider hanging racks, round racks and four-way display stands.",
      "The right display arrangement helps present clothing collections neatly without overcrowding the available space."
    ],
    href: "/garment-clothing-display-racks",
    buttonText: "Explore Garment Display Racks"
  },
  {
    title: "Footwear Display Racks",
    image: "/shoe rack.webp",
    imageAlt: "Footwear display racks for organising shoes, sandals and slippers in retail shoe stores.",
    description: [
      "Footwear stores need practical display arrangements to showcase different shoe styles, sizes and collections.",
      "Shoe display racks help retailers organise shoes, sandals and slippers while making individual products easier to view.",
      "The appropriate rack design depends on the number of products, available wall or floor space and showroom display preferences."
    ],
    href: "/footwear-shoe-display-racks",
    buttonText: "Explore Footwear Racks"
  },
  {
    title: "Pharmacy and Medical Store Racks",
    image: "/medical.webp",
    imageAlt: "Pharmacy display racks and medical store shelving for organising healthcare and personal care products.",
    description: [
      "Pharmacies handle multiple product categories, including medicines, healthcare essentials and personal care products.",
      "Pharmacy display racks help organise merchandise according to product categories, dimensions and storage requirements.",
      "Suitable shelving arrangements can improve product accessibility while making better use of available wall and floor space."
    ],
    href: "/pharmacy-medical-store-racks",
    buttonText: "Explore Pharmacy Display Racks"
  },
  {
    title: "Mobile and Electronics Display Racks",
    image: "/electronics.webp",
    imageAlt: "Mobile and electronics display racks for showcasing smartphones, electronic devices and accessories.",
    description: [
      "Mobile shops and electronics showrooms require organised display arrangements for smartphones, accessories and electronic products.",
      "Electronics display racks help present merchandise clearly while making efficient use of limited showroom space.",
      "Rack configurations can be selected according to product dimensions, display requirements and the overall showroom design."
    ],
    href: "/mobile-electronics-display-racks",
    buttonText: "Explore Mobile and Electronics Racks"
  },
  {
    title: "Cosmetics and Beauty Display Racks",
    image: "/Cosmetic-Display-Racks.webp",
    imageAlt: "Cosmetic display racks for organising makeup, skincare and beauty products in retail stores.",
    description: [
      "Cosmetics and beauty stores stock a wide variety of products, including skincare, makeup and personal care essentials.",
      "Cosmetic display racks help retailers arrange products by brand, category or product type, making different collections easier to browse.",
      "A well-planned display arrangement improves product visibility and helps maintain an organised retail environment."
    ],
    href: "/cosmetic-beauty-accessories-display-racks",
    buttonText: "Explore Cosmetics Display Racks"
  },
  {
    title: "Books and Stationery Display Racks",
    image: "/Books-Stationery-Display.jpg",
    imageAlt: "Books and stationery display racks for organising books, notebooks and school supplies in retail stores.",
    description: [
      "Bookshops and stationery stores need organised shelving to display books, notebooks, educational materials and everyday stationery products.",
      "Books and stationery display racks help arrange merchandise by category while keeping products accessible to customers.",
      "The suitable configuration depends on product sizes, storage capacity and the available retail space."
    ],
    href: "/stationery-book-toy-display-racks",
    buttonText: "Explore Books and Stationery Racks"
  },
  {
    title: "Bakery and Confectionery Display Racks",
    image: "/Bakery-Display-Racks.jpg",
    imageAlt: "Bakery display racks for presenting packaged bakery products, bread, pastries and confectionery.",
    description: [
      "A well-planned bakery display makes products easier for customers to view and select.",
      "Bakery and confectionery display racks can be used for packaged bakery products, snacks, sweets and other related merchandise.",
      "When choosing a display arrangement, consider the product type, available space and applicable food storage and hygiene requirements."
    ],
    href: "/bakery-snacks-confectionery-display-racks",
    buttonText: "Explore Bakery Display Racks"
  },
  {
    title: "Home and Kitchen Display Racks",
    image: "/Home-Kitchen-Display-Racks.jpg",
    imageAlt: "Home and kitchen display racks for organising household products and kitchen accessories.",
    description: [
      "Home and kitchen retail stores require practical shelving arrangements for displaying household products, kitchen accessories and everyday essentials.",
      "Display racks help organise merchandise by category, size and product type while keeping items accessible.",
      "The right shelving configuration depends on the product range, available floor space and store layout."
    ],
    href: "/products",
    buttonText: "Explore Home and Kitchen Racks"
  },
  {
    title: "Display Racks for Other Retail Businesses",
    image: "/Books-Stationery-Display.jpg",
    imageAlt: "Retail display shelving for organising books, stationery, hardware and other merchandise.",
    description: [
      "Different retail businesses have different shelving and product presentation requirements.",
      "Apart from the categories mentioned above, display racks can also be planned for hardware stores, toy shops, gift stores and other retail environments.",
      "The ideal configuration depends on the products being displayed, storage requirements and the available store space."
    ],
    href: "/",
    buttonText: "Explore Retail Display Solutions"
  }
];


const factors = [
    ["Store dimensions", "Measure the available area and identify where the racks will be installed. This avoids overcrowded aisles and poorly planned display sections."],
    ["Rack dimensions", "Consider height, width and depth according to your products and available space."],
    ["Shelf configuration", "Decide how many shelves are required and how products will be arranged."],
    ["Material and finish", "Discuss suitable material and finishing options based on the intended application and usage."],
    ["Load capacity", "Check the specified load-bearing capacity for individual shelves and complete rack units. Never assume all racks have the same capacity."],
    ["Design and colour", "Select a configuration that works with your store interiors and merchandising requirements."],
];



const supplierChecks = [
    ["Understand the product specifications", "Ask for details about the material, dimensions, shelf thickness, finish and specified load capacity. These help you compare rack options more accurately."],
    ["Check the available product range", "A supplier with relevant product categories makes it easier to plan multiple display sections for the same store."],
    ["Discuss customisation requirements", "If your store needs specific rack dimensions, shelf arrangements or colours, confirm which customisation options are available."],
    ["Review actual product photographs", "Ask to see photographs of the actual racks, available finishes and completed installations, not only generic catalogue images."],
    ["Confirm commercial and delivery terms", "Before confirming, discuss pricing, quantity, minimum order requirements, transportation, manufacturing timelines and installation arrangements, wherever applicable."],
];

const locations = [
    ["Delhi", "Explore display rack requirements for supermarkets, grocery outlets and retail stores in Delhi.", `${BASE}/display-rack-manufacturer-in-delhi/`],
    ["Noida", "Find information about supermarket shelving and retail display rack solutions for businesses in Noida.", `${BASE}/display-rack-manufacturer-in-noida/`],
    ["Gurgaon", "Explore display rack options for retail stores, commercial spaces and showrooms in Gurgaon.", `${BASE}/display-rack-manufacturer-in-gurgaon/`],
    ["Ghaziabad", "Discover suitable display rack categories for grocery stores, supermarkets and other retail businesses in Ghaziabad.", `${BASE}/display-rack-manufacturer-in-ghaziabad/`],
];

const steps = [
    ["Tell us about your business", "Let us know whether you are setting up a supermarket, grocery shop, garment showroom, pharmacy or another type of retail store."],
    ["Select your required rack categories", "Mention the types of racks you need, along with the approximate quantity."],
    ["Share your store layout", "Provide store dimensions, photographs or a floor plan if available."],
    ["Discuss specifications and pricing", "Review material, dimensions, design, finish, load capacity and other specifications before requesting a quotation."],
    ["Confirm the order requirements", "Once the configuration is finalised, confirm the commercial terms, quantity and delivery arrangements."],
];

const faqs = [
    ["What display units can be used?", "Commonly supermarkets use gondola and wall display units together with specialist displays. Appropriate units vary depending on both the supermarket and the items for sale."],
    ["What is the difference between a gondola and wall display?", "Gondola displays are generally self-supporting and stand alone. Wall displays are built to be fixed to a wall, which makes them ideal for the front of a supermarket."],
    ["Can I have tailor made displays?", "Yes. Customisation can relate to size and shelf design, among other features, and options vary by what a particular company can offer. Share your requirements so we can assess whether custom displays can be produced for you."],
    ["What displays are appropriate for a grocery store?", "As with supermarkets, wall displays, gondolas and speciality displays are often used in grocery stores. The right choice varies with the space available and the goods on sale."],
    ["How do I determine the correct size for displays?", "First assess the size of your store and decide which items you wish to display. Then consider suitable heights, widths and depths, and how customers will move around your store, to arrive at the best display sizes."],
    ["What should I mention to get a quote?", "Specify the type of rack(s) you need and estimated numbers. Also mention where the racks should be delivered, and share design samples or images from your own store if possible. This helps the sales team understand your needs."],
    ["Can I order display racks in large numbers?", "This varies according to the products and production process. Please contact the manufacturer to discuss whether large orders can be accepted."],
    ["Do you deliver display racks throughout India?", "Yes, we accept orders from across India. Please provide your PIN code along with order details so that we can assess and organise delivery."],
    ["How do I assess the quality of display racks?", "Look at product details, materials used and the structure of the shelves, and check the specified weight that can be supported. Ideally view sample racks, or images of real products, before ordering."],
    ["How do I ask for quotes from display rack companies?", "Use the online contact form, telephone or WhatsApp. Specify the type of display rack you want, the numbers required and where you wish the items to be delivered."],
];

/* ----------------------------- small pieces ----------------------------- */

function Container({ children, className = "" }) {
    return (
        <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
            {children}
        </div>
    );
}

function SectionHead({ title, intro, light = false }) {
    return (
        <div className="max-w-2xl">
            <h2
                className="font-heading text-2xl font-bold leading-tight sm:text-[2rem]"
                style={{ color: light ? "#fff" : C.navy }}
            >
                {title}
            </h2>
            <span
                className="mt-3 block h-[3px] w-10 rounded-full"
                style={{ background: C.orange }}
            />
            {intro && (
                <p
                    className="mt-4 text-[15px] leading-relaxed sm:text-base"
                    style={{ color: light ? "#C9D6E6" : "#44586F" }}
                >
                    {intro}
                </p>
            )}
        </div>
    );
}

function PrimaryButton({ href, onClick, children, className = "" }) {
    const classNames = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`;

    return (
        onClick ? (
            <button
                type="button"
                onClick={onClick}
                className={classNames}
                style={{ background: C.orange, outlineColor: C.orange }}
            >
                {children}
            </button>
        ) : (
            <a
                href={href}
                className={classNames}
                style={{ background: C.orange, outlineColor: C.orange }}
            >
                {children}
            </a>
        )
    );
}

function GhostButton({ href, onClick, children, dark = false, ...linkProps }) {
    const className =
        "inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
    const style = {
        borderColor: dark ? C.navy : "rgba(255,255,255,.45)",
        color: dark ? C.navy : "#fff",
        outlineColor: C.orange,
    };

    if (onClick) {
        return (
            <button type="button" onClick={onClick} className={className} style={style}>
                {children}
            </button>
        );
    }

    return (
        <a
            href={href}
            className={className}
            style={style}
            {...linkProps}
        >
            {children}
        </a>
    );
}

function FaqItem({ q, a, open, onToggle, id }) {
    return (
        <div className="border-b" style={{ borderColor: C.line }}>
            <h3>
                <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={open}
                    aria-controls={`faq-${id}`}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2"
                    style={{ outlineColor: C.orange }}
                >
                    <span
                        className="text-[15px] font-semibold sm:text-base"
                        style={{ color: C.navy }}
                    >
                        {q}
                    </span>
                    <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                        style={{ color: open ? C.orange : C.navy }}
                    />
                </button>
            </h3>
            {open && (
                <p
                    id={`faq-${id}`}
                    className="pb-5 pr-8 text-[15px] leading-relaxed"
                    style={{ color: "#44586F" }}
                >
                    {a}
                </p>
            )}
        </div>
    );
}

/* -------------------------------- page --------------------------------- */

export default function Page() {
      const reduce = useReducedMotion();

    const sliderRef = useRef(null);

const scrollCategories = (direction) => {
  if (!sliderRef.current) return;

  const amount = sliderRef.current.clientWidth * 0.8;

  sliderRef.current.scrollBy({
    left: direction === "next" ? amount : -amount,
    behavior: "smooth",
  });
};
    const [openFaq, setOpenFaq] = useState(0);
    const [inquiryOpen, setInquiryOpen] = useState(false);
    const openInquiry = () => setInquiryOpen(true);

    return (
        <main className="font-body antialiased" style={{ color: C.ink }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap');
        .font-heading { font-family: 'Sora', ui-sans-serif, system-ui, sans-serif; }
        .font-body { font-family: 'Manrope', ui-sans-serif, system-ui, sans-serif; }
        .rack-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
          background-size: 44px 44px;
        }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
      `}</style>

            {/* ------------------------------ HERO ------------------------------ */}

            <motion.section
                className="rack-grid relative isolate overflow-hidden"
                style={{
                    backgroundImage: `
      linear-gradient(
        90deg,
        rgba(243,246,252,0.94) 0%,
        rgba(255,255,255,0.88) 50%,
     rgba(238,243,250,0.90) 100%
      ),
      url('/green rack.webp')
    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.12 }}
            >
                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-20 -top-32 h-[250px] w-[450px] rounded-full border border-[#12469C]/10" />
                <div className="pointer-events-none absolute -right-10 -top-20 h-[250px] w-[350px] rounded-full border border-[#12469C]/10" />
                <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#F7931E]/5 blur-3xl" />

                <Container className="relative z-10 grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-24">

                    {/* LEFT CONTENT */}
                    <motion.div
                        className="max-w-2xl"
                        variants={{
                            hidden: { opacity: 0, x: -40 },
                            show: {
                                opacity: 1,
                                x: 0,
                                transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                            },
                        }}
                    >
                        <p className="inline-flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#12469C] shadow-sm sm:text-sm">
                            <span className="h-2 w-2 rounded-full bg-[#F7931E]" />
                            Arya Insulation Pvt. Ltd.
                        </p>

                        <h1 className="font-heading mt-6 text-3xl font-extrabold leading-[1.12] text-[#12469C] sm:text-5xl lg:text-[56px]">
                            Display Rack Manufacturer{" "}
                            <span style={{ color: C.orange }}>
                                in India
                            </span>
                        </h1>

                        <span
                            className="mt-6 block h-1 w-20 rounded-full"
                            style={{ background: C.orange }}
                        />

                        <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-[#44586F] sm:text-lg">
                            When setting up new retail outlets, whether superstores,
                            shops or fashion display areas, you need display racks
                            that can both accommodate and organise your stock effectively.
                        </p>

                        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#44586F] sm:text-lg">
                            We provide display racks suitable for a wide range of retail
                            environments including superstores, shops and drug stores.
                            Browse the options, then contact us to talk through your
                            specific needs.
                        </p>

                        {/* CTA BUTTONS */}
                        <motion.div
                            className="mt-8 flex flex-wrap gap-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <PrimaryButton onClick={openInquiry}>
                                Request a Quotation
                                <ArrowRight size={17} />
                            </PrimaryButton>

                            <GhostButton onClick={openInquiry}>
                                Talk to Our Team
                            </GhostButton>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT ENQUIRY FORM */}
                    <motion.aside
                        className="relative"
                        variants={{
                            hidden: { opacity: 0, y: 45 },
                            show: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.8,
                                    delay: 0.15,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                    >
                        <div className="relative overflow-hidden rounded-2xl border border-[#12469C]/10 bg-white p-5 shadow-[0_25px_65px_-25px_rgba(18,52,122,0.25)] sm:rounded-3xl sm:p-7 lg:p-8">

                            {/* Form Top Accent */}
                            <div
                                className="absolute left-0 top-0 h-1.5 w-full"
                                style={{ background: C.orange }}
                            />

                            {/* FORM HEADING */}
                            <div className="mb-6">
                                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F7931E]">
                                    Get a Quick Quote
                                </span>

                                <h2
                                    className="font-heading mt-3 !text-2xl font-extrabold leading-tight sm:text-3xl"
                                    style={{ color: C.navy }}
                                >
                                    Setting up a new store?{" "}
                                    <span style={{ color: C.orange }}>
                                        Send us:
                                    </span>
                                </h2>


                            </div>

                            <form
                                action={QUOTE_URL}
                                method="GET"
                                className="space-y-2"
                            >
                                {/* NAME + PHONE */}
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="relative">
                                        <User
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                                        />
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name*"
                                            required
                                            className="h-[54px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-500 focus:border-[#F58220] focus:bg-white focus:ring-2 focus:ring-orange-100"
                                        />
                                    </div>

                                    <div className="relative">
                                        <Phone
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                                        />
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Mobile Number*"
                                            required
                                            className="h-[54px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-500 focus:border-[#F58220] focus:bg-white focus:ring-2 focus:ring-orange-100"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}
                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Your Email*"
                                        required
                                        className="h-[54px] w-full rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-500 focus:border-[#F58220] focus:bg-white focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>

                                {/* RACK TYPE */}
                                <div className="relative">
                                    <Layers3
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#12469C]/60"
                                    />

                                    <select
                                        name="rack_type"
                                        required
                                        defaultValue=""
                                        className="h-[54px] w-full appearance-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] pl-11 pr-10 text-sm text-gray-600 outline-none transition focus:border-[#F58220] focus:bg-white focus:ring-2 focus:ring-orange-100"
                                    >
                                        <option value="" disabled>
                                            Select Display Rack Type*
                                        </option>
                                        <option value="Wall Display Rack">Wall Display Rack</option>
                                        <option value="Gondola Display Rack">Gondola Display Rack</option>
                                        <option value="Supermarket Rack">Supermarket Rack</option>
                                        <option value="Retail Display Rack">Retail Display Rack</option>
                                        <option value="Departmental Store Rack">Departmental Store Rack</option>
                                        <option value="Custom Display Rack">Custom Display Rack</option>
                                        <option value="Other">Other</option>
                                    </select>

                                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                                        <ArrowRight size={16} className="rotate-90" />
                                    </span>
                                </div>

                                {/* REQUIREMENTS */}
                                <div className="relative">
                                    <MessageSquareText
                                        size={18}
                                        className="absolute left-4 top-4 text-[#12469C]/60"
                                    />

                                    <textarea
                                        name="requirements"
                                        rows={3}
                                        placeholder="Your Requirements*"
                                        required
                                        className="w-full resize-none rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] py-4 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-500 focus:border-[#F58220] focus:bg-white focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>

                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    className="group flex h-[58px] w-full items-center justify-center gap-3 rounded-xl text-base font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    style={{ background: C.orange }}
                                >
                                    Submit Enquiry

                                    <ArrowRight
                                        size={19}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </button>

                                <p className="text-center text-xs text-gray-500">
                                    Share your details and our team will get in touch with you.
                                </p>
                            </form>
                        </div>
                    </motion.aside>

                </Container>

                {/* BOTTOM ORANGE ACCENT */}
                <div
                    className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-full"
                    style={{ background: C.orange }}
                />
            </motion.section>


            {/* --------------------------- CATEGORIES --------------------------- */}
        <section className="relative isolate overflow-hidden bg-[#F7F9FC] py-14 sm:py-16 lg:py-20">

    {/* Background Decoration */}
    <div className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full border border-[#EAF0F7]" />
    <div className="pointer-events-none absolute -right-16 top-28 h-56 w-56 rounded-full border border-[#EAF0F7]" />

    <div className="relative z-10 mx-auto w-full max-w-[1500px] px-3 sm:px-7 lg:px-10">

      {/* Section Heading */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:mb-10 md:flex-row md:items-end">

        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[3px] w-10 bg-[#F67516]" />

            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F67516] sm:text-sm">
              Explore Our Collection
            </span>
          </div>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[clamp(30px,4vw,58px)] font-extrabold leading-tight tracking-tight text-[#193653]"
          >
            Our Product{" "}
            <span className="text-[#2252A3]">Categories.</span>
          </motion.h2>

          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[#5B6B84] sm:text-base">
            Explore our complete range of supermarket display racks and
            retail fixtures designed for modern retail spaces.
          </p>
        </div>

        {/* View All */}
        <a
          href="/products"
          className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full border border-[#DCE5F1] bg-white py-2 pl-5 pr-2 text-sm font-bold text-[#193653] shadow-sm transition-all duration-300 hover:border-[#F67516] hover:text-[#F67516]"
        >
          View All Products

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F67516] text-white transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight size={19} />
          </span>
        </a>

      </div>

      {/* Slider Header */}
      <div className="mb-5 flex items-center justify-between">

        <p className="text-xs font-semibold text-[#718096] sm:text-sm">
          Explore {CATEGORY_CONTENT.length} Product Categories
        </p>

        {/* Slider Arrows */}
        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={() => scrollCategories("prev")}
            aria-label="Previous categories"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5F1] bg-white text-[#193653] shadow-sm transition-all hover:border-[#F67516] hover:bg-[#F67516] hover:text-white"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scrollCategories("next")}
            aria-label="Next categories"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE5F1] bg-white text-[#193653] shadow-sm transition-all hover:border-[#F67516] hover:bg-[#F67516] hover:text-white"
          >
            <ChevronRight size={20} />
          </button>

        </div>
      </div>

      {/* Category Slider */}
      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 sm:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >

        {CATEGORY_CONTENT.map((item, index) => (

          <motion.article
            key={item.href + index}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: reduce ? 0 : index * 0.04 }}
            className="category-slide group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E5EBF3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4DFED] hover:shadow-xl sm:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >

            {/* Image */}
            <a
              href={item.href}
              className="relative block aspect-[4/3] overflow-hidden bg-[#F1F5F9]"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#10243F]/30 to-transparent opacity-60" />
            </a>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4 sm:p-5">

              <h3 className="mb-3 text-lg font-extrabold leading-snug text-[#193653] transition-colors group-hover:text-[#2252A3] sm:text-xl">
                {item.title}
              </h3>

              <div className="flex flex-1 flex-col gap-3 text-sm leading-relaxed text-[#64748B]">

                {item.description.map((paragraph, pIndex) => (
                  <p key={pIndex}>
                    {paragraph}
                  </p>
                ))}

              </div>

              {/* Explore Button */}
              <a
                href={item.href}
                className="mt-5 inline-flex w-fit items-center gap-2 border-b-2 border-[#F67516] pb-1 text-sm font-bold text-[#193653] transition-all hover:gap-3 hover:text-[#F67516]"
              >
                {item.buttonText}

                <ArrowRight size={17} />
              </a>

            </div>

          </motion.article>

        ))}

      </div>

    </div>
  </section>


            {/* ------------------------ CUSTOM SOLUTIONS ------------------------ */}
            <section style={{ background: C.soft }} className="py-16 sm:py-20">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                        <div>
                            <SectionHead
                                title="Custom Display Rack Solutions for Your Store"
                                intro="Not all shops require the same type of shelving. Large supermarkets and smaller stores, and even two stores selling comparable items, can have different needs depending on the layout of each store."
                            />
                            <p className="mt-4 text-[15px] leading-relaxed text-[#44586F]">
                                If you already have a store layout or rack design in mind, share
                                it while requesting a quotation. It helps make the initial
                                discussion more specific.
                            </p>
                            <div className="mt-6">
                                <PrimaryButton onClick={openInquiry}>
                                    Share Your Layout <ArrowRight size={16} />
                                </PrimaryButton>
                            </div>
                        </div>

                        <div>
                            <p
                                className="mb-4 text-sm font-semibold"
                                style={{ color: C.navy }}
                            >
                                Before selecting display racks, consider:
                            </p>
                            <dl className="grid gap-4 sm:grid-cols-2">
                                {factors.map(([t, d]) => (
                                    <div
                                        key={t}
                                        className="rounded-lg bg-white p-5"
                                        style={{ borderLeft: `3px solid ${C.orange}` }}
                                    >
                                        <dt
                                            className="font-heading text-[15px] font-bold"
                                            style={{ color: C.navy }}
                                        >
                                            {t}
                                        </dt>
                                        <dd className="mt-1.5 text-[14px] leading-relaxed text-[#44586F]">
                                            {d}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </Container>
            </section>

            {/* ---------------------------- INDUSTRIES --------------------------- */}
            <Industries />

            {/* ---------------------- CHOOSING A MANUFACTURER --------------------- */}


            <section
                style={{ background: C.soft }}
                className="relative overflow-hidden py-12 sm:py-14"
            >
                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#12469C]/5 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#f7931e]/10 blur-3xl" />

                <Container>
                    <div className="relative">
                        <SectionHead
                            title="What to Consider When Choosing a Display Rack Manufacturer in India"
                            intro="Choosing a manufacturer is not just about comparing the price of two rack designs. The specifications, product suitability and order requirements also matter. Here are some things worth discussing with your supplier."
                        />

                        <div className="mt-10 mb-6 flex flex-wrap items-center justify-between gap-3">



                        </div>



                        {/* Checklist Cards */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                            {supplierChecks.map(([t, d], i) => (
                                <motion.div
                                    key={t}
                                    initial={{ opacity: 0, y: 35 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: i * 0.08,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#12469C]/10 bg-white p-4 shadow-[0_15px_35px_-25px_rgba(18,52,122,0.3)] transition-all duration-300 hover:-translate-y-2 hover:border-[#F7931E]/40 hover:shadow-[0_22px_40px_-20px_rgba(18,52,122,0.3)] sm:rounded-3xl sm:p-7"
                                >
                                    {/* Top Number and Icon */}
                                    <div className="flex items-center justify-between">
                                        <span className="font-heading text-3xl font-extrabold tracking-tight text-[#12469C]/10 sm:text-5xl">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>

                                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3E5] text-[#F7931E] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#F7931E] group-hover:text-white sm:h-12 sm:w-12">
                                            <CheckCircle2 size={22} />
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <h3
                                        className="font-heading mt-4 text-[14px] font-extrabold leading-snug transition-colors group-hover:text-[#F7931E] sm:mt-6 sm:text-xl"
                                        style={{ color: C.navy }}
                                    >
                                        {t}
                                    </h3>

                                    <p className="mt-3 text-[12px] leading-relaxed text-[#44586F] sm:text-[14.5px]">
                                        {d}
                                    </p>

                                    {/* Bottom Accent */}
                                    <div className="mt-auto pt-6">
                                        <span className="block h-1 w-10 rounded-full bg-[#F7931E] transition-all duration-300 group-hover:w-20" />
                                    </div>

                                    {/* Hover Decoration */}
                                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#12469C]/5 transition-transform duration-500 group-hover:scale-150" />
                                </motion.div>
                            ))}
                        </div>



                    </div>
                </Container>
            </section>



            {/* ----------------------------- LOCATIONS --------------------------- */}

            <section
                style={{ background: C.soft }}
                className="relative overflow-hidden py-16 sm:py-24"
            >
                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#12469C]/5 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#f7931e]/10 blur-3xl" />

                <Container>
                    <div className="relative">
                        <SectionHead
                            title="Display Rack Enquiries from Across India"
                            intro="Indian retailers operate in varied set-ups. Whether you are opening a supermarket, grocery store or retail space in a metro, the first task is to determine the right type of retail shelving for your operation. We accept requests for retail racks from locations across India. Delivery, logistics and contract details are verified depending on the location and nature of the order."
                        />

                        {/* Location Heading */}
                        <div className="mt-12 mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F7931E]">
                                    Explore by location
                                </span>
                                <h3
                                    className="font-heading mt-2 text-xl font-extrabold sm:text-2xl"
                                    style={{ color: C.navy }}
                                >
                                    Our Location Pages
                                </h3>
                            </div>

                            <div className="flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-white px-4 py-2">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                                <span className="text-xs font-semibold text-[#44586F] sm:text-sm">
                                    Serving Across India
                                </span>
                            </div>
                        </div>

                        {/* Location Cards */}
                        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                            {locations.map(([city, d, href], i) => (
                                <a
                                    key={city}
                                    href={href}
                                    className="group relative flex min-h-full flex-col overflow-hidden rounded-2xl border bg-white p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_-20px_rgba(18,70,156,0.25)] sm:rounded-3xl sm:p-6"
                                    style={{ borderColor: C.line }}
                                >
                                    {/* Top Accent */}
                                    <div
                                        className="absolute left-0 top-0 h-1 w-0 transition-all duration-500 group-hover:w-full"
                                        style={{ background: C.orange }}
                                    />

                                    {/* Number + Icon */}
                                    <div className="flex items-center justify-between">
                                        <span className="font-heading text-xs font-extrabold tracking-widest text-[#12469C]/30">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3E5] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#f7931e] sm:h-12 sm:w-12">
                                            <MapPin
                                                size={21}
                                                className="text-[#F7931E] transition-colors group-hover:text-white"
                                            />
                                        </div>
                                    </div>

                                    {/* City Name */}
                                    <h3
                                        className="font-heading mt-5 text-[14px] font-extrabold leading-snug transition-colors group-hover:text-[#F7931E] sm:mt-7 sm:text-[17px]"
                                        style={{ color: C.navy }}
                                    >
                                        Display Rack Manufacturer in {city}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-3 text-[12px] leading-relaxed text-[#44586F] sm:text-[14px]">
                                        {d}
                                    </p>

                                    {/* Bottom Link */}
                                    <div
                                        className="mt-auto flex items-center justify-between border-t pt-4 mt-5"
                                        style={{ borderColor: C.line }}
                                    >
                                        <span className="text-[11px] font-bold text-[#12469C] sm:text-sm">
                                            Explore Location
                                        </span>

                                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#12469C]/5 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#f7931e]">
                                            <ArrowRight
                                                size={16}
                                                className="text-[#12469C] transition-colors group-hover:text-white"
                                            />
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {/* Bottom Information Banner */}
                        <div className="mt-8 overflow-hidden rounded-2xl bg-[#102C59] p-5 sm:mt-10 sm:rounded-3xl sm:p-8">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F7931E] sm:h-14 sm:w-14">
                                        <MapPin size={25} />
                                    </div>

                                    <div>
                                        <h3 className="font-heading text-base font-bold !text-white sm:text-xl">
                                            Looking for Display Racks in Your City?
                                        </h3>
                                        <p className="mt-2 max-w-2xl text-xs leading-relaxed !text-white sm:text-sm">
                                            For locations outside these cities, share your PIN code and
                                            order requirements to check supply feasibility.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={openInquiry}
                                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#f7931e] px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white hover:text-[#102C59]"
                                >
                                    Send Your Enquiry
                                    <ArrowRight size={17} />
                                </button>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>


            {/* ------------------------------ PROCESS ---------------------------- */}

            <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#f3f6fc] 
py-14 sm:py-20">
                <Container>
                    <SectionHead
                        title="How to Get the Right Display Rack for Your Business"
                        intro="Planning your rack requirements becomes easier when you have the basic information ready. Here is how you can get started."
                    />

                    <ol className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5">
                        {steps.map(([t, d], i) => (
                            <motion.li
                                key={t}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="relative flex h-full flex-col items-center rounded-[22px] border border-[#12469C]/10 bg-white px-3 pb-6 pt-6 text-center shadow-[0_20px_40px_-25px_rgba(18,52,122,0.35)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_45px_-22px_rgba(18,52,122,0.4)] sm:rounded-[30px] sm:px-5 sm:pb-8 sm:pt-8"
                            >
                                {/* Step Number */}
                                <span
                                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-base font-extrabold text-white shadow-md sm:h-14 sm:w-14 sm:text-xl"
                                    style={{
                                        background: i === 0 ? C.orange : C.navy,
                                    }}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>

                                {/* Heading */}
                                <h3
                                    className="font-heading mt-5 text-[15px] font-extrabold leading-snug sm:mt-6 sm:text-xl"
                                    style={{ color: C.navy }}
                                >
                                    {t}
                                </h3>

                                {/* Description */}
                                <p className="mt-3 text-[12px] leading-relaxed text-[#44586F] sm:text-[14px]">
                                    {d}
                                </p>

                                {/* Bottom Design */}
                                <div className="mt-auto pt-6">
                                    <span className="block h-1 w-12 rounded-full bg-[#f7931e] sm:w-20" />
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </Container>
            </section>


            {/* -------------------------------- FAQ ------------------------------ */}

            <section
                style={{ background: C.soft }}
                className="relative overflow-hidden py-10 sm:py-10 lg:py-10"
            >
                {/* Background decoration */}
                <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#12469C]/5 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-[#F7931E]/10 blur-3xl" />

                <Container className="relative grid max-w-7xl gap-10 mx-auto">
                    {/* Left Content */}
                    <motion.div
                        className="mx-auto flex max-w-2xl flex-col items-center text-center"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-[2px] w-10 bg-[#F7931E]" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#12469C]">
                                Got Questions?
                            </span>
                        </div>



                        <h2 className="max-w-lg text-3xl font-extrabold leading-tight text-[#12469C]
       sm:text-4xl lg:text-[42px]">
                            Frequently Asked Questions About

                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-[#596A80] sm:text-base">
                            Can't find your answer here? Send us your requirement and our team
                            will help you find the right display rack solution.
                        </p>



                    </motion.div>

                    {/* FAQ Accordion */}
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mx-auto w-full max-w-7xl"
                    >


                        <div className="space-y-3 px-5">
                            {faqs.map(([q, a], i) => (
                                <motion.div
                                    key={q}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ duration: 0.35, delay: i * 0.06 }}
                                    className={`overflow-hidden rounded-xl border bg-white transition-all px-5 duration-300 ${openFaq === i
                                            ? "border-[#12469C]/30 shadow-lg shadow-[#12469C]/5"
                                            : "border-[#12469C]/10 shadow-sm hover:border-[#F7931E]/50"
                                        }`}
                                >
                                    <FaqItem
                                        key={q}
                                        id={i}
                                        q={q}
                                        a={a}
                                        open={openFaq === i}
                                        onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                                    />
                                </motion.div>
                            ))}
                        </div>


                    </motion.div>
                </Container>
            </section>


            {/* ------------------------------- CTA ------------------------------- */}

            <section
                className="rack-grid relative isolate overflow-hidden"
                style={{
                    background: `linear-gradient(135deg, ${C.navy} 0%, ${C.navy3} 100%)`,
                }}
            >
                {/* Decorative background */}
                <div className="pointer-events-none absolute -left-32 -top-32  w-80 rounded-full bg-white/5 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-40 -right-20  w-96 rounded-full bg-[#F7931E]/15 blur-3xl" />

                <Container className="relative py-13 sm:py-10 lg:py-15">
                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto max-w-5xl text-center"
                    >
                        {/* Top Label */}
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-[#F7931E]" />
                            <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">
                                Let's Build Your Store Better
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="font-heading mx-auto max-w-7xl text-2xl font-extrabold leading-tight !text-white sm:text-4xl lg:text-5xl">
                            Planning a New Store or Upgrading Your Existing Display?

                        </h2>

                        <span className="mx-auto mt-6 block h-1 w-20 rounded-full bg-[#F7931E]" />

                        {/* Description */}
                        <p className="mx-auto mt-7 max-w-7xl text-sm leading-7 !text-white sm:text-base sm:leading-8">
                            The right display arrangement starts with understanding your
                            products, store dimensions and everyday business requirements.
                            Explore the available display rack categories and share your project
                            details with Arya Insulation Pvt. Ltd. Our team can discuss the
                            available options and the next steps for your enquiry.
                        </p>

                        <p className="mx-auto mt-3 max-w-7xl text-sm leading-7 !text-white sm:text-base sm:leading-8">
                            Whether you need supermarket shelving, gondola racks, grocery
                            displays or specialised retail racks, start with a clear
                            understanding of what your store needs.
                        </p>

                        {/* CTA Buttons */}
                        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
                            <PrimaryButton onClick={openInquiry}>
                                Request a Quotation <ArrowRight size={16} />
                            </PrimaryButton>

                            <GhostButton href="contact-us" target="_blank" rel="noreferrer">
                                Contact Our Team
                            </GhostButton>

                            <GhostButton href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                                <MessageCircle size={16} /> WhatsApp Enquiry
                            </GhostButton>
                        </div>

                        {/* Bottom Highlight */}
                        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
                            {[
                                "Retail Display Solutions",
                                "Multiple Rack Categories",
                                "Enquiry-Based Assistance",
                            ].map((item, i) => (
                                <div
                                    key={item}
                                    className="flex items-center justify-center gap-2 text-xs font-semibold text-[#D5E0EE] sm:text-sm"
                                >
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F7931E]/15 text-[#F7931E]">
                                        ✓
                                    </span>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </Container>
            </section>

            <Popup
                open={inquiryOpen}
                onClose={() => setInquiryOpen(false)}
                place="Display Rack Manufacturer in India"
            />
        </main>
    );
}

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
import Link from "next/link";
import Products from "@/components/Products";
import Popup from "@/components/Popup";
import Price from "@/components/Price";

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
    "Identify suitable display rack types based on your business and products.",
    "Discuss rack dimensions, materials, shelving arrangements and weight capacity.",
    "Review your store photos or floor plan to analyse available space.",
    "Discuss order quantities, delivery requirements and other order details.",
    "Review quotations, product specifications and costs before placing an order.",
];

const ORDER_STEPS = [
    {
        title: "Type of Business",
        text: "Tell us about your business, such as a supermarket, grocery shop, Kirana store or pharmacy, and whether you are starting a new business or redesigning an existing store.",
    },
    {
        title: "Types of Display Racks Required",
        text: "Specify the display racks you need, such as supermarket racks, gondola racks, grocery/Kirana racks, wall-mounted racks, fruit and vegetable racks, clothing racks, shoe racks or pharmacy racks.",
    },
    {
        title: "Rack Dimensions & Quantity",
        text: "Share the approximate dimensions, preferred specifications and number of display racks required for your store.",
    },
    {
        title: "Delivery Destination",
        text: "Provide your delivery location, city and postal PIN code so we can understand your delivery requirements.",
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
        a: "The cost varies depending on several factors, including rack dimensions, materials and thickness, number and positioning of shelves, weight capacity, colour and finish, order size and delivery details. Please share your display rack requirements and order quantity to obtain a quotation.",
    },
    {
        q: "Can I order display racks in specific sizes?",
        a: "Yes. Please let us know your desired rack sizes, including height, width and depth, together with your preferred colours. Availability of particular rack sizes will depend on the product types you require. Contact our team to discuss your requirements.",
    },
    {
        q: "Which display racks are suitable for small grocery and Kirana stores?",
        a: "Both wall-mounted and smaller free-standing display racks can be suitable for small grocery and Kirana stores. Suitability depends on available floor space and requirements for easy access for both customers and store staff.",
    },
    {
        q: "Are double-sided gondola display racks suitable for supermarkets?",
        a: "Yes. Double-sided gondola racks are often placed down the centre of supermarket aisles to display products on both sides. Rack size should be determined according to store configuration, aisle width and product type.",
    },
    {
        q: "What information do I need to provide to obtain a quote?",
        a: "Please share the types of display racks you wish to order, approximate rack dimensions and your delivery post code. Providing your order quantity is also helpful. Store photos or a store plan can further assist us in analysing your requirements.",
    },
    {
        q: "Can I order display racks in large numbers?",
        a: "Yes. Ordering details, including minimum order quantities, vary according to product type. Please contact us to discuss your anticipated order quantities and confirm the requirements.",
    },
    {
        q: "Do you organise delivery and installation of display racks in Delhi?",
        a: "Yes. We can organise delivery and installation of display racks according to your specified delivery destination and product type. Please share your post code and requirements to confirm the details.",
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
        <div className={`mb-12 max-w-7xl ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
                <span
                    className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] ${light
                            ? "bg-white/10 text-orange-300 ring-1 ring-white/15"
                            : "bg-orange-50 text-orange-600 ring-1 ring-orange-100"
                        }`}
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {eyebrow}
                </span>
            )}

            <h2
                className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.7rem] ${light ? "!text-white" : "text-[#0B2960]"
                    }`}
            >
                {title}
            </h2>

            <div
                className={`mt-5 h-1 w-16 rounded-full bg-[#F97316] ${center ? "mx-auto" : ""
                    }`}
            />

            {description && (
                <p
                    className={`mt-5 text-base leading-8 sm:text-lg ${light ? "!text-white" : "text-slate-600"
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

function ContactButtons({ dark = false, large = false, onRequestQuote }) {
    const base =
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition duration-300 focus:outline-none focus-visible:ring-4";

    return (
        <div className="flex flex-wrap gap-3">
            <PrimaryButton onClick={onRequestQuote}>
                Request a Quote
            </PrimaryButton>

            <Link
                href="/contact-us"
                className={`${base} ${dark
                        ? "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/30"
                        : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white focus-visible:ring-blue-200"
                    } ${large ? "px-6 py-4" : ""}`}
            >
                Contact Us
            </Link>

            <a
                href={`tel:${PHONE}`}
                className={`${base} ${dark
                        ? "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/30"
                        : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white focus-visible:ring-blue-200"
                    } ${large ? "px-6 py-4" : ""}`}
            >
                <Phone className="h-4 w-4" />
                Call Us
            </a>

            <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${base} ${dark
                        ? "border border-white/25 text-white hover:bg-white/10 focus-visible:ring-white/30"
                        : "border border-[#0B2960]/20 text-[#0B2960] hover:bg-[#0B2960] hover:text-white focus-visible:ring-blue-200"
                    } ${large ? "px-6 py-4" : ""}`}
            >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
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
    const [quoteOpen, setQuoteOpen] = useState(false);
    const openQuotePopup = () => setQuoteOpen(true);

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
                            Looking for a display rack manufacturer in Delhi?{" "}
                            <a
                                href="https://displayrackmanufacturer.co.in/"
                                className="font-bold text-[#12469C] hover:text-[#F7931E]"
                            >
                                Arya Insulation Pvt. Ltd.
                            </a>{" "}
                            is a display rack manufacturer and supplier providing
                            display rack services for a variety of retail outlets.
                        </p>

                        <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
                            Our range of display racks includes supermarket, gondola,
                            grocery and Kirana shops, fruit and vegetable, clothing,
                            shoe, pharmacy, mobile and electronic store, beauty and
                            bakery display racks.
                        </p>

                        <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64748B] sm:text-base">
                            Contact us to discuss your display rack requirements and
                            obtain a quotation.
                        </p>

                        {/* CTA BUTTONS */}
                        <div className="mt-8">
                            <ContactButtons
                                dark
                                large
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

                          
                            </div>

                            {/* FORM */}
                            <form action="" method="GET" className="space-y-4">

                                <div className="grid gap-4 sm:grid-cols-2">

                                    <div>
                                       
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
                                            <option value="Fruit and Vegetable Rack">Fruit and Vegetable Rack</option>
                                            <option value="Clothing Rack">Clothing Rack</option>
                                            <option value="Shoe Rack">Shoe Rack</option>
                                            <option value="Pharmacy Rack">Pharmacy Rack</option>
                                            <option value="Mobile and Electronic Rack">Mobile and Electronic Rack</option>
                                            <option value="Beauty Display Rack">Beauty Display Rack</option>
                                            <option value="Bakery Display Rack">Bakery Display Rack</option>
                                            <option value="Wall Display Rack">Wall Display Rack</option>
                                            <option value="Custom Display Rack">Custom Display Rack</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <ChevronDown size={17} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    </div>
                                </div>

                                <div>
                                   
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


            <section className="relative overflow-hidden bg-[#F3F6FC] py-14 sm:py-16 lg:py-20">
                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#12469C]/[0.05] blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#F7931E]/[0.06] blur-3xl" />

                <Container>
                    <SectionHeading
                        eyebrow="Planning Guide"
                        title="How to Choose Suitable Display Racks"
                        description="Before ordering display racks, analyse your store requirements to determine which options may work best for your business."
                    />

                    <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {CHECKLIST.map(({ icon: Icon, title, text }, index) => (
                            <motion.div
                                key={title}
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: index * 0.06 }}
                                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_25px_rgba(16,36,63,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#12469C]/30 hover:shadow-[0_16px_35px_rgba(16,36,63,0.09)] sm:p-6"
                            >
                                {/* Top Accent */}
                                <div className="absolute left-0 top-0 h-1 w-0 bg-[#F7931E] transition-all duration-300 group-hover:w-full" />

                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#12469C]/[0.07] text-[#12469C] transition-all duration-300 group-hover:bg-[#12469C] group-hover:text-white">
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    <span className="text-3xl font-black leading-none text-slate-100 transition-colors group-hover:text-[#12469C]/10">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-extrabold leading-snug text-[#10243F]">
                                    {title}
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                    {text}
                                </p>

                                <div className="mt-5 h-px w-full bg-slate-100 transition-colors group-hover:bg-[#12469C]/15" />


                            </motion.div>
                        ))}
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

                    <SectionHeading

                        description="Customers based in these (and other) areas can provide us with their post code(s) and specify their order requirements to enable us to check details relating to delivery and transport.
As mentioned above, we also receive requests from customers based outside Delhi – throughout India. Again, delivery details and costs will depend on both destination and order size.
"
                        light
                    />


                </Container>
            </section>

            {/* =====================================================
          COST FACTORS
      ===================================================== */}

            <Price />

            {/* =====================================================
          FINAL CTA
      ===================================================== */}



            <section className="relative overflow-hidden bg-[#F3F6FC] py-12 sm:py-10 lg:py-15">
                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#12469C]/[0.06] blur-3xl" />
                <div className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#F7931E]/[0.08] blur-3xl" />

                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#E1E8F2] bg-white px-6 py-10 text-center shadow-[0_20px_60px_rgba(16,36,63,0.07)] sm:px-12 sm:py-14 lg:px-20"
                    >
                        {/* Decorative Shapes */}
                        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-[#12469C]/[0.04]" />
                        <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full border-[28px] border-[#F7931E]/[0.05]" />

                        <div className="relative z-10 max-w-7xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-[#12469C]/[0.05] px-4 py-2">
                                <MessageCircle size={15} className="text-[#12469C]" />
                                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#12469C]">
                                    Let's Connect
                                </span>
                            </div>

                            <h2 className="mx-auto text-3xl font-extrabold leading-tight tracking-tight text-[#10243F] sm:text-4xl lg:text-5xl">
                                Looking for a Display Rack Manufacturer in{" "}
                                <span className="text-[#12469C]">Delhi?</span>
                            </h2>

                            <p className="mx-auto mt-5  text-sm leading-7 text-slate-600 sm:text-base">
                                Contact Arya Insulation Pvt Ltd to discuss your display rack
                                requirements. Share your business type, rack requirements,
                                approximate dimensions and delivery destination to obtain a quote.
                            </p>

                            <p className="mt-3 text-sm font-semibold text-[#10243F] sm:text-base">
                                Let us discuss suitable display rack options for your business.
                            </p>

                            {/* Small CTA */}
                            <div className="mt-8 flex justify-center">
                                <button
                                    type="button"
                                    onClick={openQuotePopup}
                                    className="group inline-flex items-center gap-3 rounded-full bg-[#12469C] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#12469C]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0A347B] hover:shadow-xl"
                                >
                                    Get a Free Quote
                                    <MoveUpRight
                                        size={17}
                                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </button>
                            </div>



                        </div>
                    </motion.div>
                </Container>
            </section>



            {/* =====================================================
          WHY CHOOSE ARYA
      ===================================================== */}


            <section className="relative isolate overflow-hidden bg-[#F3F6FC] py-16 sm:py-24">

                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

                <Container className="relative z-10">

                    {/* SECTION HEADING */}
                    <div className="mb-12 max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#12469C]/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#12469C] shadow-sm">
                            <span className="h-2 w-2 rounded-full bg-[#F7931E]" />
                            Why Arya Insulation
                        </span>

                        <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#10243F] sm:text-4xl lg:text-5xl">
                            Discuss Your Display Rack Requirements{" "}
                            <span className="text-[#F7931E]">With Our Team</span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-[#64748B]">
                            Arya Insulation Pvt Ltd provides display rack services for a
                            wide range of retail outlets, including supermarkets, grocery
                            and Kirana shops, pharmacies and clothing stores.
                        </p>
                    </div>

                    <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

                        {/* LEFT: SUPPORT CARDS */}
                        <div className="relative overflow-hidden rounded-[28px] bg-[#102D60] p-6 shadow-[0_25px_60px_-25px_rgba(16,45,96,0.35)] sm:p-9">

                            {/* Decorative Circles */}
                            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

                            <div className="relative z-10">

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
                                        How We Can Help
                                    </span>
                                    <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
                                        Our Support
                                    </span>
                                </div>

                                <h3 className="mt-5 text-2xl font-extrabold !text-white sm:text-3xl">
                                    We Can Assist You To:
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-7 !text-white">
                                    Get guidance in exploring display rack options that suit
                                    your retail space, products and business requirements.
                                </p>

                                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                                    {SUPPORT.map((item, index) => (
                                        <motion.div
                                            key={item}
                                            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.45, delay: index * 0.07 }}
                                            className="group flex gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-white/10"
                                        >
                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-400 text-white shadow-lg shadow-orange-500/20">
                                                <Check className="h-4 w-4" />
                                            </span>

                                            <p className="text-sm font-medium leading-7 !text-blue-50">
                                                {item}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>


                            </div>
                        </div>

                        {/* RIGHT: ORDERING PROCESS */}
                        <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_55px_-30px_rgba(16,36,63,0.2)] sm:p-9">

                            {/* Top Accent */}
                            <div className="absolute left-0 top-0 h-1.5 w-full bg-[#F7931E]" />

                            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
                                <Send className="h-4 w-4" />
                                Simple Enquiry Process
                            </span>

                            <h3 className="mt-5 text-2xl font-extrabold text-[#10243F] sm:text-3xl">
                                Ordering Display Racks
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                To help us analyse your requirements and provide a quote,
                                please share the following information:
                            </p>

                            {/* STEPS */}
                            <div className="mt-9 space-y-7">
                                {ORDER_STEPS.map((step, index) => (
                                    <motion.div
                                        key={step.title}
                                        initial={shouldReduceMotion ? false : { opacity: 0, x: 15 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.45, delay: index * 0.1 }}
                                        className="group relative flex gap-4"
                                    >

                                        {/* NUMBER */}
                                        <div className="relative shrink-0">
                                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#12469C]/10 bg-[#EFF4FC] text-sm font-extrabold text-[#12469C] transition-all duration-300 group-hover:bg-[#F7931E] group-hover:text-white">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            {index !== ORDER_STEPS.length - 1 && (
                                                <span className="absolute left-1/2 top-14 h-[calc(100%+12px)] w-px -translate-x-1/2 border-l border-dashed border-slate-300" />
                                            )}
                                        </div>

                                        {/* CONTENT */}
                                        <div className="flex-1 pb-2">
                                            <h4 className="text-base font-extrabold text-[#10243F] transition-colors group-hover:text-[#F7931E]">
                                                {step.title}
                                            </h4>

                                            <p className="mt-2 text-sm leading-7 text-slate-500">
                                                {step.text}
                                            </p>
                                        </div>

                                        <MoveRight className="mt-2 h-5 w-5 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-[#F7931E]" />
                                    </motion.div>
                                ))}
                            </div>

                            {/* CTA */}
                            <div className="mt-7 border-t border-slate-100 pt-6">
                                <button
                                    type="button"
                                    onClick={openQuotePopup}
                                    className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-[#F7931E] px-5 py-4 text-left text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#E77F0B] hover:shadow-xl"
                                >
                                    Share Your Requirements

                                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                                        <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </button>
                            </div>

                        </div>
                    </div>

                </Container>
            </section>


            {/* =====================================================
          FAQ
      ===================================================== */}

            <section className="py-13 sm:py-15">
                <Container>
                    <SectionHeading
                        eyebrow="Frequently Asked Questions"
                        title="Display Rack Manufacturer in Delhi – FAQs"
                        description="Find answers to common questions about display rack types, pricing, sizes, orders and delivery."
                        center
                    />

                    <div className="mx-auto max-w-7xl space-y-3">
                        {FAQS.map((faq, index) => {
                            const isOpen = openFaq === index;

                            return (
                                <div
                                    key={faq.q}
                                    className={`overflow-hidden rounded-2xl border transition duration-300 ${isOpen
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
                                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${isOpen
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
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${isOpen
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




            <Popup
                open={quoteOpen}
                onClose={() => setQuoteOpen(false)}
                place="Delhi"
            />
        </main>
    );
}

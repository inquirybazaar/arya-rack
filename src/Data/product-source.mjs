import {
  ShoppingBasket,
  Apple,
  Shirt,
  Footprints,
  BriefcaseMedical,
  Smartphone,
  Sparkles,
  Cookie,
  Hammer,
  BookOpen,
  LayoutGrid,
  Store,
} from "lucide-react";

export const CATEGORIES = [
  {
    title: "Supermarket & Grocery Display Racks",
    icon: ShoppingBasket,
    image: "/Cosmetic-Display-Racks.webp", imageAlt: "Cosmetic display racks for organizing and showcasing beauty and makeup products in a retail store.",
    href: "/supermarket-grocery-display-racks",
  },
  {
    title: "Fruit & Vegetable Display Racks",
    icon: Apple,
    image: "/supermarket.webp", imageAlt: "Display racks and shelving used to organize products in a supermarket.",
    href: "product/fruit-vegetable-display-rack.webps",
  },
  {
    title: "Garment & Clothing Display Racks",
    icon: Shirt,
    image: "/clothes.webp", imageAlt: "Garment display racks used to organize and present clothing in a retail store.",
    href: "/garment-clothing-display-racks",
  },
  {
    title: "Footwear & Shoe Display Racks",
    icon: Footprints,
    image: "/shoe rack.webp", imageAlt: "Shoe rack for organizing and displaying footwear in a retail store.",
    href: "/footwear-shoe-display-racks",
  },
  {
    title: "Pharmacy & Medical Store Racks",
    icon: BriefcaseMedical,
    image: "/medical.webp", imageAlt: "Display racks and storage fixtures for organizing products in a medical store.",
    href: "/pharmacy-medical-store-racks",
  },
  {
    title: "Mobile & Electronics Display Racks",
    icon: Smartphone,
    image: "/mobile-electronics-display-racks.webp",
    href: "/mobile-electronics-display-racks",
  },
  {
    title: "Cosmetic, Beauty & Accessories Display Racks",
    icon: Sparkles,
    image: "/cosmetic-beauty-accessories-display-racks.webp",
    href: "/cosmetic-beauty-accessories-display-racks",
  },
  {
    title: "Bakery, Snacks & Confectionery Display Racks",
    icon: Cookie,
    image: "/bakery-snacks-confectionery-display-racks.webp",
    href: "/bakery-snacks-confectionery-display-racks",
  },
  {
    title: "Hardware, Paint & Tool Display Racks",
    icon: Hammer,
    image: "/hardware-paint-tool-display-racks.webp",
    href: "/hardware-paint-tool-display-racks",
  },
  {
    title: "Stationery, Book & Toy Display Racks",
    icon: BookOpen,
    image: "/stationery-book-toy-display-racks.webp",
    href: "/stationery-book-toy-display-racks",
  },
  {
    title: "Wall Mounted & Slatwall Display Systems",
    icon: LayoutGrid,
    image: "/wall-mounted-slatwall-display-systems.webp",
    href: "/wall-mounted-slatwall-display-systems",
  },
  {
    title: "Promotional & Countertop Display Stands",
    icon: Store,
    image: "/promotional-countertop-display-stands.webp",
    href: "/promotional-countertop-display-stands",
  },
];

export const raw = [
  // ===================== Supermarket & Grocery Display Racks =====================
  {
    id: "double-sided-gondola-supermarket-rack",
    slug: "double-sided-gondola-supermarket-rack",
    title: "Double Sided Gondola Supermarket Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture.",
    gallery: ["products/double-sided-gondola-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding floor display rack by Arya Insulation Pvt Ltd, designed for central aisles, supermarkets and hypermarket product displays. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding floor display rack",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Central aisles, supermarkets and hypermarket product displays",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops double sided gondola supermarket rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for central aisles, supermarkets and hypermarket product displays. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Single-sided or multi-sided merchandising configuration, as applicable",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the double sided gondola supermarket rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Double Sided Gondola Supermarket Rack | Arya Insulation",
      description: "Explore the double sided gondola supermarket rack for merchandising products on both sides of supermarket aisles. Contact Arya Insulation for product details.",
      slug: "double-sided-gondola-supermarket-rack",
      primaryKeyword: "double sided gondola supermarket rack",
      canonical: "/double-sided-gondola-supermarket-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Single Sided Wall Gondola Rack", slug: "single-sided-wall-gondola-rack", image: "/product/Single Sided Wall Gondola Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
      { title: "End Cap Gondola Display Rack", slug: "end-cap-gondola-display-rack", image: "/product/End Cap Gondola Display Rack.webp", imageAlt: "End cap gondola display rack for featured products at the end of a retail aisle." },
      { title: "Corner Gondola Display Rack", slug: "corner-gondola-display-rack", image: "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", imageAlt: "Modern Green Trimmed Supermarket Display for organized product display in retail stores." },
      { title: "Perforated Back Panel Grocery Rack", slug: "perforated-back-panel-grocery-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
    ],
  },
  {
    id: "single-sided-wall-gondola-rack",
    slug: "single-sided-wall-gondola-rack",
    title: "Single Sided Wall Gondola Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Single Sided Wall Gondola Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall.",
    gallery: ["products/single-sided-wall-gondola-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for supermarket wall sections. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Supermarket wall sections",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops single sided wall gondola rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for supermarket wall sections. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the single sided wall gondola rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Single Sided Wall Gondola Rack | Arya Insulation",
      description: "Explore the single sided wall gondola rack for wall-side merchandising in supermarkets. Contact Arya Insulation for product details.",
      slug: "single-sided-wall-gondola-rack",
      primaryKeyword: "single sided wall gondola rack",
      canonical: "/single-sided-wall-gondola-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "End Cap Gondola Display Rack", slug: "end-cap-gondola-display-rack", image: "/product/End Cap Gondola Display Rack.webp", imageAlt: "End cap gondola display rack for featured products at the end of a retail aisle." },
      { title: "Corner Gondola Display Rack", slug: "corner-gondola-display-rack", image: "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", imageAlt: "Modern Green Trimmed Supermarket Display for organized product display in retail stores." },
      { title: "Perforated Back Panel Grocery Rack", slug: "perforated-back-panel-grocery-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Wire Mesh Back Grocery Display Rack", slug: "wire-mesh-back-grocery-display-rack", image: "/product/Red and White Retail Gondola Shelf.webp", imageAlt: "Red and white retail gondola shelf for displaying products in a shop." },
    ],
  },
  {
    id: "end-cap-gondola-display-rack",
    slug: "end-cap-gondola-display-rack",
    title: "End Cap Gondola Display Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/End Cap Gondola Display Rack.webp", imageAlt: "End cap gondola display rack for featured products at the end of a retail aisle.",
    gallery: ["/product/End Cap Gondola Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding floor display rack by Arya Insulation Pvt Ltd, designed for aisle ends & offer displays. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding floor display rack",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Aisle ends & offer displays",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops end cap gondola display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for aisle ends & offer displays. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Single-sided or multi-sided merchandising configuration, as applicable",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the end cap gondola display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "End Cap Gondola Display Rack | Arya Insulation",
      description: "Explore the end cap gondola display rack for promotional displays at supermarket aisle ends. Contact Arya Insulation for product details.",
      slug: "end-cap-gondola-display-rack",
      primaryKeyword: "end cap gondola display rack",
      canonical: "/end-cap-gondola-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Corner Gondola Display Rack", slug: "corner-gondola-display-rack", image: "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", imageAlt: "Modern Green Trimmed Supermarket Display for organized product display in retail stores." },
      { title: "Perforated Back Panel Grocery Rack", slug: "perforated-back-panel-grocery-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Wire Mesh Back Grocery Display Rack", slug: "wire-mesh-back-grocery-display-rack", image: "/product/Red and White Retail Gondola Shelf.webp", imageAlt: "Red and white retail gondola shelf for displaying products in a shop." },
      { title: "Heavy Duty Supermarket Storage Rack", slug: "heavy-duty-supermarket-storage-rack", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
    ],
  },
  {
    id: "corner-gondola-display-rack",
    slug: "corner-gondola-display-rack",
    title: "Corner Gondola Display Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", imageAlt: "Modern Green Trimmed Supermarket Display for organized product display in retail stores.",
    gallery: ["/images/products/corner-gondola-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding floor display rack by Arya Insulation Pvt Ltd, designed for store corners and connecting aisle sections. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding floor display rack",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Store corners and connecting aisle sections",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops corner gondola display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for store corners and connecting aisle sections. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Single-sided or multi-sided merchandising configuration, as applicable",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the corner gondola display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Corner Gondola Display Rack | Arya Insulation",
      description: "Explore the corner gondola display rack for making use of corner space in supermarkets. Contact Arya Insulation for product details.",
      slug: "corner-gondola-display-rack",
      primaryKeyword: "corner gondola display rack",
      canonical: "/corner-gondola-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Perforated Back Panel Grocery Rack", slug: "perforated-back-panel-grocery-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Wire Mesh Back Grocery Display Rack", slug: "wire-mesh-back-grocery-display-rack", image: "/product/Red and White Retail Gondola Shelf.webp", imageAlt: "Red and white retail gondola shelf for displaying products in a shop." },
      { title: "Heavy Duty Supermarket Storage Rack", slug: "heavy-duty-supermarket-storage-rack", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
      { title: "Wooden Finish Supermarket Rack", slug: "wooden-finish-supermarket-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
    ],
  },
  {
    id: "perforated-back-panel-grocery-rack",
    slug: "perforated-back-panel-grocery-rack",
    title: "Perforated Back Panel Grocery Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories.",
    gallery: ["/product/Perforated Pegboard Wall Panel.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for grocery & fmcg stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Grocery & FMCG stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops perforated back panel grocery rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for grocery & fmcg stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the perforated back panel grocery rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Perforated Back Panel Grocery Rack | Arya Insulation",
      description: "Explore the perforated back panel grocery rack for organising grocery products on retail shelves. Contact Arya Insulation for product details.",
      slug: "perforated-back-panel-grocery-rack",
      primaryKeyword: "perforated back panel grocery rack",
      canonical: "/perforated-back-panel-grocery-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wire Mesh Back Grocery Display Rack", slug: "wire-mesh-back-grocery-display-rack", image: "/product/Red and White Retail Gondola Shelf.webp", imageAlt: "Red and white retail gondola shelf for displaying products in a shop." },
      { title: "Heavy Duty Supermarket Storage Rack", slug: "heavy-duty-supermarket-storage-rack", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
      { title: "Wooden Finish Supermarket Rack", slug: "wooden-finish-supermarket-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Gravity Bin Dry Fruit Display Rack", slug: "gravity-bin-dry-fruit-display-rack", image: "/product/Gravity Bin Dry Fruit Display Rack.webp", imageAlt: "Gravity bin dry fruit display rack for presenting loose dry fruits in a retail store." },
    ],
  },
  {
    id: "wire-mesh-back-grocery-display-rack",
    slug: "wire-mesh-back-grocery-display-rack",
    title: "Wire Mesh Back Grocery Display Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Red and White Retail Gondola Shelf.webp", imageAlt: "Red and white retail gondola shelf for displaying products in a shop.",
    gallery: ["/images/products/wire-mesh-back-grocery-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for packaged food & fmcg. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Packaged food & FMCG",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wire mesh back grocery display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for packaged food & fmcg. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wire mesh back grocery display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wire Mesh Back Grocery Display Rack | Arya Insulation",
      description: "Explore the wire mesh back grocery display rack for organising groceries and packaged products on shelves. Contact Arya Insulation for product details.",
      slug: "wire-mesh-back-grocery-display-rack",
      primaryKeyword: "wire mesh back grocery display rack",
      canonical: "/wire-mesh-back-grocery-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Heavy Duty Supermarket Storage Rack", slug: "heavy-duty-supermarket-storage-rack", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
      { title: "Wooden Finish Supermarket Rack", slug: "wooden-finish-supermarket-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Gravity Bin Dry Fruit Display Rack", slug: "gravity-bin-dry-fruit-display-rack", image: "/product/Gravity Bin Dry Fruit Display Rack.webp", imageAlt: "Gravity bin dry fruit display rack for presenting loose dry fruits in a retail store." },
      { title: "Rice & Pulses Bin Display Rack", slug: "rice-and-pulses-bin-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
    ],
  },
  {
    id: "heavy-duty-supermarket-storage-rack",
    slug: "heavy-duty-supermarket-storage-rack",
    title: "Heavy Duty Supermarket Storage Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products.",
    gallery: ["/images/products/heavy-duty-supermarket-storage-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for backstore inventory, cartons and bulk stock. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Backstore inventory, cartons and bulk stock",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops heavy duty supermarket storage rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for backstore inventory, cartons and bulk stock. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the heavy duty supermarket storage rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Heavy Duty Supermarket Storage Rack | Arya Insulation",
      description: "Explore the heavy duty supermarket storage rack for storing retail stock and supplies in supermarkets. Contact Arya Insulation for product details.",
      slug: "heavy-duty-supermarket-storage-rack",
      primaryKeyword: "heavy duty supermarket storage rack",
      canonical: "/heavy-duty-supermarket-storage-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wooden Finish Supermarket Rack", slug: "wooden-finish-supermarket-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Gravity Bin Dry Fruit Display Rack", slug: "gravity-bin-dry-fruit-display-rack", image: "/product/Gravity Bin Dry Fruit Display Rack.webp", imageAlt: "Gravity bin dry fruit display rack for presenting loose dry fruits in a retail store." },
      { title: "Rice & Pulses Bin Display Rack", slug: "rice-and-pulses-bin-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Double Sided Gondola Supermarket Rack", slug: "double-sided-gondola-supermarket-rack", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
    ],
  },
  {
    id: "wooden-finish-supermarket-rack",
    slug: "wooden-finish-supermarket-rack",
    title: "Wooden Finish Supermarket Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products.",
    gallery: ["/images/products/wooden-finish-supermarket-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for premium & organic stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS with Wooden Laminate may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Premium & organic stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wooden finish supermarket rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS with Wooden Laminate are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for premium & organic stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wooden finish supermarket rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wooden Finish Supermarket Rack | Arya Insulation",
      description: "Explore the wooden finish supermarket rack for organising products in supermarkets and grocery stores. Contact Arya Insulation for product details.",
      slug: "wooden-finish-supermarket-rack",
      primaryKeyword: "wooden finish supermarket rack",
      canonical: "/wooden-finish-supermarket-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Gravity Bin Dry Fruit Display Rack", slug: "gravity-bin-dry-fruit-display-rack", image: "/product/Gravity Bin Dry Fruit Display Rack.webp", imageAlt: "Gravity bin dry fruit display rack for presenting loose dry fruits in a retail store." },
      { title: "Rice & Pulses Bin Display Rack", slug: "rice-and-pulses-bin-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Double Sided Gondola Supermarket Rack", slug: "double-sided-gondola-supermarket-rack", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Single Sided Wall Gondola Rack", slug: "single-sided-wall-gondola-rack", image: "/product/Single Sided Wall Gondola Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
    ],
  },
  {
    id: "gravity-bin-dry-fruit-display-rack",
    slug: "gravity-bin-dry-fruit-display-rack",
    title: "Gravity Bin Dry Fruit Display Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Gravity Bin Dry Fruit Display Rack.webp", imageAlt: "Gravity bin dry fruit display rack for presenting loose dry fruits in a retail store.",
    gallery: ["/images/products/gravity-bin-dry-fruit-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for dry fruits & bulk foods. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Acrylic + MS Frame may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Dry fruits & bulk foods",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops gravity bin dry fruit display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic + MS Frame are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for dry fruits & bulk foods. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the gravity bin dry fruit display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Gravity Bin Dry Fruit Display Rack | Arya Insulation",
      description: "Explore the gravity bin dry fruit display rack for displaying dry fruits in grocery and retail stores. Contact Arya Insulation for product details.",
      slug: "gravity-bin-dry-fruit-display-rack",
      primaryKeyword: "gravity bin dry fruit display rack",
      canonical: "/gravity-bin-dry-fruit-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Rice & Pulses Bin Display Rack", slug: "rice-and-pulses-bin-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Double Sided Gondola Supermarket Rack", slug: "double-sided-gondola-supermarket-rack", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Single Sided Wall Gondola Rack", slug: "single-sided-wall-gondola-rack", image: "/product/Single Sided Wall Gondola Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
      { title: "End Cap Gondola Display Rack", slug: "end-cap-gondola-display-rack", image: "/product/End Cap Gondola Display Rack.webp", imageAlt: "End cap gondola display rack for featured products at the end of a retail aisle." },
    ],
  },
  {
    id: "rice-and-pulses-bin-display-rack",
    slug: "rice-and-pulses-bin-display-rack",
    title: "Rice & Pulses Bin Display Rack",
    category: "Supermarket & Grocery Display Racks",
    eyebrow: "SUPERMARKET & GROCERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items.",
    gallery: ["/images/products/rice-and-pulses-bin-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for loose grains & staples. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS + Acrylic/PVC Bins may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Loose grains & staples",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops rice & pulses bin display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS + Acrylic/PVC Bins are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for loose grains & staples. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the rice & pulses bin display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Rice & Pulses Bin Display Rack | Arya Insulation",
      description: "Explore the rice & pulses bin display rack for storing and presenting rice and pulses in grocery shops. Contact Arya Insulation for product details.",
      slug: "rice-and-pulses-bin-display-rack",
      primaryKeyword: "rice & pulses bin display rack",
      canonical: "/rice-and-pulses-bin-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Double Sided Gondola Supermarket Rack", slug: "double-sided-gondola-supermarket-rack", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Single Sided Wall Gondola Rack", slug: "single-sided-wall-gondola-rack", image: "/product/Single Sided Wall Gondola Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
      { title: "End Cap Gondola Display Rack", slug: "end-cap-gondola-display-rack", image: "/product/End Cap Gondola Display Rack.webp", imageAlt: "End cap gondola display rack for featured products at the end of a retail aisle." },
      { title: "Corner Gondola Display Rack", slug: "corner-gondola-display-rack", image: "/product/Modern Green-Trimmed Supermarket Display - Copy.webp", imageAlt: "Modern Green Trimmed Supermarket Display for organized product display in retail stores." },
    ],
  },
  // ===================== Fruit & Vegetable Display Racks =====================
  {
    id: "fruit-and-vegetable-display-rack",
    slug: "fruit-and-vegetable-display-rack",
    title: "Fruit & Vegetable Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store.",
    gallery: ["/images/products/fruit-and-vegetable-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for supermarket fresh section. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Supermarket fresh section",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops fruit & vegetable display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for supermarket fresh section. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the fruit & vegetable display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Fruit & Vegetable Display Rack | Arya Insulation",
      description: "Explore the fruit & vegetable display rack for presenting fresh produce in grocery stores. Contact Arya Insulation for product details.",
      slug: "fruit-and-vegetable-display-rack",
      primaryKeyword: "fruit & vegetable display rack",
      canonical: "/fruit-and-vegetable-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Stepped Fruit Display Rack", slug: "stepped-fruit-display-rack", image: "/product/Stepped Fruit Display Rack.webp", imageAlt: "Stepped fruit display rack for presenting fresh fruit at different shelf levels." },
      { title: "Vegetable Display Stand", slug: "vegetable-display-stand", image: "/product/Vegetable Display Stand.webp", imageAlt: "Vegetable display stand for presenting fresh produce in a grocery store." },
      { title: "Stainless Steel Vegetable Display Rack", slug: "stainless-steel-vegetable-display-rack", image: "/product/Stainless Steel Vegetable Display Rack.webp", imageAlt: "Stainless steel vegetable display rack for presenting fresh produce." },
      { title: "Basket Type Fruit Display Rack", slug: "basket-type-fruit-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
    ],
  },
  {
    id: "stepped-fruit-display-rack",
    slug: "stepped-fruit-display-rack",
    title: "Stepped Fruit Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Stepped Fruit Display Rack.webp", imageAlt: "Stepped fruit display rack for presenting fresh fruit at different shelf levels.",
    gallery: ["/images/products/stepped-fruit-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for fruit shops & supermarkets. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Fruit shops & supermarkets",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops stepped fruit display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for fruit shops & supermarkets. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the stepped fruit display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Stepped Fruit Display Rack | Arya Insulation",
      description: "Explore the stepped fruit display rack for displaying fresh fruit in grocery stores. Contact Arya Insulation for product details.",
      slug: "stepped-fruit-display-rack",
      primaryKeyword: "stepped fruit display rack",
      canonical: "/stepped-fruit-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Vegetable Display Stand", slug: "vegetable-display-stand", image: "/product/Vegetable Display Stand.webp", imageAlt: "Vegetable display stand for presenting fresh produce in a grocery store." },
      { title: "Stainless Steel Vegetable Display Rack", slug: "stainless-steel-vegetable-display-rack", image: "/product/Stainless Steel Vegetable Display Rack.webp", imageAlt: "Stainless steel vegetable display rack for presenting fresh produce." },
      { title: "Basket Type Fruit Display Rack", slug: "basket-type-fruit-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Island Fruit & Vegetable Display Table", slug: "island-fruit-and-vegetable-display-table", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
    ],
  },
  {
    id: "vegetable-display-stand",
    slug: "vegetable-display-stand",
    title: "Vegetable Display Stand",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Vegetable Display Stand.webp", imageAlt: "Vegetable display stand for presenting fresh produce in a grocery store.",
    gallery: ["/images/products/vegetable-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for organic & premium stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Wood / Pine Crates may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Organic & premium stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops vegetable display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / Pine Crates are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for organic & premium stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the vegetable display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Vegetable Display Stand | Arya Insulation",
      description: "Explore the vegetable display stand for presenting fresh vegetables in grocery shops. Contact Arya Insulation for product details.",
      slug: "vegetable-display-stand",
      primaryKeyword: "vegetable display stand",
      canonical: "/vegetable-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Stainless Steel Vegetable Display Rack", slug: "stainless-steel-vegetable-display-rack", image: "/product/Stainless Steel Vegetable Display Rack.webp", imageAlt: "Stainless steel vegetable display rack for presenting fresh produce." },
      { title: "Basket Type Fruit Display Rack", slug: "basket-type-fruit-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Island Fruit & Vegetable Display Table", slug: "island-fruit-and-vegetable-display-table", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Wall Mounted Vegetable Display Rack", slug: "wall-mounted-vegetable-display-rack", image: "/product/Wall Mounted Vegetable Display Rack.webp", imageAlt: "Wall mounted vegetable display rack for presenting fresh produce." },
    ],
  },
  {
    id: "stainless-steel-vegetable-display-rack",
    slug: "stainless-steel-vegetable-display-rack",
    title: "Stainless Steel Vegetable Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Stainless Steel Vegetable Display Rack.webp", imageAlt: "Stainless steel vegetable display rack for presenting fresh produce.",
    gallery: ["/images/products/stainless-steel-vegetable-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for wet & fresh produce areas. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; Stainless Steel 304 may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Wet & fresh produce areas",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops stainless steel vegetable display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Stainless Steel 304 are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for wet & fresh produce areas. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the stainless steel vegetable display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Stainless Steel Vegetable Display Rack | Arya Insulation",
      description: "Explore the stainless steel vegetable display rack for fresh produce displays in grocery stores. Contact Arya Insulation for product details.",
      slug: "stainless-steel-vegetable-display-rack",
      primaryKeyword: "stainless steel vegetable display rack",
      canonical: "/stainless-steel-vegetable-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Basket Type Fruit Display Rack", slug: "basket-type-fruit-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Island Fruit & Vegetable Display Table", slug: "island-fruit-and-vegetable-display-table", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Wall Mounted Vegetable Display Rack", slug: "wall-mounted-vegetable-display-rack", image: "/product/Wall Mounted Vegetable Display Rack.webp", imageAlt: "Wall mounted vegetable display rack for presenting fresh produce." },
      { title: "Onion & Potato Storage Display Rack", slug: "onion-and-potato-storage-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
    ],
  },
  {
    id: "basket-type-fruit-display-rack",
    slug: "basket-type-fruit-display-rack",
    title: "Basket Type Fruit Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store.",
    gallery: ["/product/retail_rack_light_gray_square.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for fruit shops & mini marts. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire + Plastic Baskets may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Fruit shops & mini marts",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops basket type fruit display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire + Plastic Baskets are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for fruit shops & mini marts. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the basket type fruit display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Basket Type Fruit Display Rack | Arya Insulation",
      description: "Explore the basket type fruit display rack for displaying fruit in grocery and produce shops. Contact Arya Insulation for product details.",
      slug: "basket-type-fruit-display-rack",
      primaryKeyword: "basket type fruit display rack",
      canonical: "/basket-type-fruit-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Island Fruit & Vegetable Display Table", slug: "island-fruit-and-vegetable-display-table", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Wall Mounted Vegetable Display Rack", slug: "wall-mounted-vegetable-display-rack", image: "/product/Wall Mounted Vegetable Display Rack.webp", imageAlt: "Wall mounted vegetable display rack for presenting fresh produce." },
      { title: "Onion & Potato Storage Display Rack", slug: "onion-and-potato-storage-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Stackable Vegetable Rack", slug: "stackable-vegetable-rack", image: "/product/Stackable Vegetable Rack.webp", imageAlt: "Stackable vegetable rack for organizing fresh produce in a grocery store." },
    ],
  },
  {
    id: "island-fruit-and-vegetable-display-table",
    slug: "island-fruit-and-vegetable-display-table",
    title: "Island Fruit & Vegetable Display Table",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store.",
    gallery: ["/images/products/island-fruit-and-vegetable-display-table.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for store centre fresh zone. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Store centre fresh zone",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops island fruit & vegetable display table for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for store centre fresh zone. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the island fruit & vegetable display table. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Island Fruit & Vegetable Display Table | Arya Insulation",
      description: "Explore the island fruit & vegetable display table for presenting fresh produce in grocery stores. Contact Arya Insulation for product details.",
      slug: "island-fruit-and-vegetable-display-table",
      primaryKeyword: "island fruit & vegetable display table",
      canonical: "/island-fruit-and-vegetable-display-table",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Vegetable Display Rack", slug: "wall-mounted-vegetable-display-rack", image: "/product/Wall Mounted Vegetable Display Rack.webp", imageAlt: "Wall mounted vegetable display rack for presenting fresh produce." },
      { title: "Onion & Potato Storage Display Rack", slug: "onion-and-potato-storage-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Stackable Vegetable Rack", slug: "stackable-vegetable-rack", image: "/product/Stackable Vegetable Rack.webp", imageAlt: "Stackable vegetable rack for organizing fresh produce in a grocery store." },
      { title: "Fruit & Vegetable Display Rack", slug: "fruit-and-vegetable-display-rack", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
    ],
  },
  {
    id: "wall-mounted-vegetable-display-rack",
    slug: "wall-mounted-vegetable-display-rack",
    title: "Wall Mounted Vegetable Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Vegetable Display Rack.webp", imageAlt: "Wall mounted vegetable display rack for presenting fresh produce.",
    gallery: ["/product/Wall Mounted Vegetable Display Rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for vegetable shops (wall side). Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Vegetable shops (wall side)",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted vegetable display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for vegetable shops (wall side). Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted vegetable display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Vegetable Display Rack | Arya Insulation",
      description: "Explore the wall mounted vegetable display rack for displaying produce while saving floor space. Contact Arya Insulation for product details.",
      slug: "wall-mounted-vegetable-display-rack",
      primaryKeyword: "wall mounted vegetable display rack",
      canonical: "/wall-mounted-vegetable-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Onion & Potato Storage Display Rack", slug: "onion-and-potato-storage-display-rack", image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store." },
      { title: "Stackable Vegetable Rack", slug: "stackable-vegetable-rack", image: "/product/Stackable Vegetable Rack.webp", imageAlt: "Stackable vegetable rack for organizing fresh produce in a grocery store." },
      { title: "Fruit & Vegetable Display Rack", slug: "fruit-and-vegetable-display-rack", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Stepped Fruit Display Rack", slug: "stepped-fruit-display-rack", image: "/product/Stepped Fruit Display Rack.webp", imageAlt: "Stepped fruit display rack for presenting fresh fruit at different shelf levels." },
    ],
  },
  {
    id: "onion-and-potato-storage-display-rack",
    slug: "onion-and-potato-storage-display-rack",
    title: "Onion & Potato Storage Display Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/retail_rack_light_gray_square.webp", imageAlt: "Light grey retail display rack for showcasing merchandise in a store.",
    gallery: ["/product/retail_rack_light_gray_square.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for vegetable shops & kirana. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Vegetable shops & kirana",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops onion & potato storage display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for vegetable shops & kirana. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the onion & potato storage display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Onion & Potato Storage Display Rack | Arya Insulation",
      description: "Explore the onion & potato storage display rack for storing and displaying onions and potatoes in produce shops. Contact Arya Insulation for product details.",
      slug: "onion-and-potato-storage-display-rack",
      primaryKeyword: "onion & potato storage display rack",
      canonical: "/onion-and-potato-storage-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Stackable Vegetable Rack", slug: "stackable-vegetable-rack", image: "/product/Stackable Vegetable Rack.webp", imageAlt: "Stackable vegetable rack for organizing fresh produce in a grocery store." },
      { title: "Fruit & Vegetable Display Rack", slug: "fruit-and-vegetable-display-rack", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Stepped Fruit Display Rack", slug: "stepped-fruit-display-rack", image: "/product/Stepped Fruit Display Rack.webp", imageAlt: "Stepped fruit display rack for presenting fresh fruit at different shelf levels." },
      { title: "Vegetable Display Stand", slug: "vegetable-display-stand", image: "/product/Vegetable Display Stand.webp", imageAlt: "Vegetable display stand for presenting fresh produce in a grocery store." },
    ],
  },
  {
    id: "stackable-vegetable-rack",
    slug: "stackable-vegetable-rack",
    title: "Stackable Vegetable Rack",
    category: "Fruit & Vegetable Display Racks",
    eyebrow: "FRUIT & VEGETABLE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Stackable Vegetable Rack.webp", imageAlt: "Stackable vegetable rack for organizing fresh produce in a grocery store.",
    gallery: ["/images/products/stackable-vegetable-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for mandi & vegetable vendors. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; Plastic Crates + MS Stand may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Mandi & vegetable vendors",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops stackable vegetable rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Plastic Crates + MS Stand are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for mandi & vegetable vendors. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Trays, baskets or angled levels can be configured for produce",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the stackable vegetable rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Stackable Vegetable Rack | Arya Insulation",
      description: "Explore the stackable vegetable rack for displaying vegetables in grocery shops. Contact Arya Insulation for product details.",
      slug: "stackable-vegetable-rack",
      primaryKeyword: "stackable vegetable rack",
      canonical: "/stackable-vegetable-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Fruit & Vegetable Display Rack", slug: "fruit-and-vegetable-display-rack", image: "product/Fruit-Vegetable-Display-Rack.webp", imageAlt: "Fruit and vegetable display rack for presenting fresh produce in a grocery store." },
      { title: "Stepped Fruit Display Rack", slug: "stepped-fruit-display-rack", image: "/product/Stepped Fruit Display Rack.webp", imageAlt: "Stepped fruit display rack for presenting fresh fruit at different shelf levels." },
      { title: "Vegetable Display Stand", slug: "vegetable-display-stand", image: "/product/Vegetable Display Stand.webp", imageAlt: "Vegetable display stand for presenting fresh produce in a grocery store." },
      { title: "Stainless Steel Vegetable Display Rack", slug: "stainless-steel-vegetable-display-rack", image: "/product/Stainless Steel Vegetable Display Rack.webp", imageAlt: "Stainless steel vegetable display rack for presenting fresh produce." },
    ],
  },
  // ===================== Garment & Clothing Display Racks =====================
  {
    id: "round-garment-display-rack",
    slug: "round-garment-display-rack",
    title: "Round Garment Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Round Garment Display Rack.webp", imageAlt: "Round garment display rack for displaying clothing around a central rail.",
    gallery: ["/images/products/round-garment-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for apparel showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Chrome / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated or chrome finish, as selected",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Apparel showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops round garment display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Chrome / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for apparel showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the round garment display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Round Garment Display Rack | Arya Insulation",
      description: "Explore the round garment display rack for presenting clothing around a retail floor display. Contact Arya Insulation for product details.",
      slug: "round-garment-display-rack",
      primaryKeyword: "round garment display rack",
      canonical: "/round-garment-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Two Way Garment Display Rack", slug: "two-way-garment-display-rack", image: "/product/Two Way Garment Display Rack.webp", imageAlt: "Two way garment display rack for presenting clothing on two sides." },
      { title: "Four Way Garment Display Rack", slug: "four-way-garment-display-rack", image: "/product/Four Way Garment Display Rack.webp", imageAlt: "Four way garment display rack for displaying clothing from multiple sides." },
      { title: "Single Rail Clothes Display Rack", slug: "single-rail-clothes-display-rack", image: "/product/Single Rail Clothes Display Rack.webp", imageAlt: "Single rail clothes display rack for hanging garments in a retail store." },
      { title: "Double Rail Garment Display Rack", slug: "double-rail-garment-display-rack", image: "/product/Double Rail Garment Display Rack.webp", imageAlt: "Double rail garment display rack for displaying clothing on two hanging rails." },
    ],
  },
  {
    id: "two-way-garment-display-rack",
    slug: "two-way-garment-display-rack",
    title: "Two Way Garment Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Two Way Garment Display Rack.webp", imageAlt: "Two way garment display rack for presenting clothing on two sides.",
    gallery: ["/images/products/two-way-garment-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for apparel showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Chrome / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated or chrome finish, as selected",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Apparel showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops two way garment display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Chrome / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for apparel showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the two way garment display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Two Way Garment Display Rack | Arya Insulation",
      description: "Explore the two way garment display rack for presenting garments from multiple sides. Contact Arya Insulation for product details.",
      slug: "two-way-garment-display-rack",
      primaryKeyword: "two way garment display rack",
      canonical: "/two-way-garment-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Four Way Garment Display Rack", slug: "four-way-garment-display-rack", image: "/product/Four Way Garment Display Rack.webp", imageAlt: "Four way garment display rack for displaying clothing from multiple sides." },
      { title: "Single Rail Clothes Display Rack", slug: "single-rail-clothes-display-rack", image: "/product/Single Rail Clothes Display Rack.webp", imageAlt: "Single rail clothes display rack for hanging garments in a retail store." },
      { title: "Double Rail Garment Display Rack", slug: "double-rail-garment-display-rack", image: "/product/Double Rail Garment Display Rack.webp", imageAlt: "Double rail garment display rack for displaying clothing on two hanging rails." },
      { title: "Wall Mounted Garment Display Rack", slug: "wall-mounted-garment-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
    ],
  },
  {
    id: "four-way-garment-display-rack",
    slug: "four-way-garment-display-rack",
    title: "Four Way Garment Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Four Way Garment Display Rack.webp", imageAlt: "Four way garment display rack for displaying clothing from multiple sides.",
    gallery: ["product/four-way-garment-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for apparel showrooms & malls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Chrome / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated or chrome finish, as selected",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Apparel showrooms & malls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops four way garment display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Chrome / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for apparel showrooms & malls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the four way garment display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Four Way Garment Display Rack | Arya Insulation",
      description: "Explore the four way garment display rack for presenting clothing in apparel stores. Contact Arya Insulation for product details.",
      slug: "four-way-garment-display-rack",
      primaryKeyword: "four way garment display rack",
      canonical: "/four-way-garment-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Single Rail Clothes Display Rack", slug: "single-rail-clothes-display-rack", image: "/product/Single Rail Clothes Display Rack.webp", imageAlt: "Single rail clothes display rack for hanging garments in a retail store." },
      { title: "Double Rail Garment Display Rack", slug: "double-rail-garment-display-rack", image: "/product/Double Rail Garment Display Rack.webp", imageAlt: "Double rail garment display rack for displaying clothing on two hanging rails." },
      { title: "Wall Mounted Garment Display Rack", slug: "wall-mounted-garment-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Rolling Garment Rack", slug: "rolling-garment-rack", image: "/product/Rolling Garment Rack.webp", imageAlt: "Rolling garment rack for hanging and moving clothing within a retail store." },
    ],
  },
  {
    id: "single-rail-clothes-display-rack",
    slug: "single-rail-clothes-display-rack",
    title: "Single Rail Clothes Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Single Rail Clothes Display Rack.webp", imageAlt: "Single rail clothes display rack for hanging garments in a retail store.",
    gallery: ["/images/products/single-rail-clothes-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for boutiques. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Boutiques",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops single rail clothes display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for boutiques. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the single rail clothes display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Single Rail Clothes Display Rack | Arya Insulation",
      description: "Explore the single rail clothes display rack for hanging clothing in apparel stores. Contact Arya Insulation for product details.",
      slug: "single-rail-clothes-display-rack",
      primaryKeyword: "single rail clothes display rack",
      canonical: "/single-rail-clothes-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Double Rail Garment Display Rack", slug: "double-rail-garment-display-rack", image: "/product/Double Rail Garment Display Rack.webp", imageAlt: "Double rail garment display rack for displaying clothing on two hanging rails." },
      { title: "Wall Mounted Garment Display Rack", slug: "wall-mounted-garment-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Rolling Garment Rack", slug: "rolling-garment-rack", image: "/product/Rolling Garment Rack.webp", imageAlt: "Rolling garment rack for hanging and moving clothing within a retail store." },
      { title: "Saree Display Rack", slug: "saree-display-rack", image: "/product/Saree Display Rack.webp", imageAlt: "Saree display rack for presenting folded and draped sarees in a clothing store." },
    ],
  },
  {
    id: "double-rail-garment-display-rack",
    slug: "double-rail-garment-display-rack",
    title: "Double Rail Garment Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "product/Double Rail Garment Display Rack.webp", imageAlt: "Double rail garment display rack for displaying clothing on two hanging rails.",
    gallery: ["/images/products/double-rail-garment-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for boutiques & showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Boutiques & showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops double rail garment display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for boutiques & showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the double rail garment display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Double Rail Garment Display Rack | Arya Insulation",
      description: "Explore the double rail garment display rack for hanging apparel in clothing stores. Contact Arya Insulation for product details.",
      slug: "double-rail-garment-display-rack",
      primaryKeyword: "double rail garment display rack",
      canonical: "/double-rail-garment-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Garment Display Rack", slug: "wall-mounted-garment-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Rolling Garment Rack", slug: "rolling-garment-rack", image: "/product/Rolling Garment Rack.webp", imageAlt: "Rolling garment rack for hanging and moving clothing within a retail store." },
      { title: "Saree Display Rack", slug: "saree-display-rack", image: "/product/Saree Display Rack.webp", imageAlt: "Saree display rack for presenting folded and draped sarees in a clothing store." },
      { title: "Innerwear Display Rack", slug: "innerwear-display-rack", image: "/product/Innerwear Display Rack.webp", imageAlt: "Innerwear display rack for organizing packaged undergarments." },
    ],
  },
  {
    id: "wall-mounted-garment-display-rack",
    slug: "wall-mounted-garment-display-rack",
    title: "Wall Mounted Garment Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall.",
    gallery: ["/images/products/wall-mounted-garment-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for showroom walls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / Aluminium may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Showroom walls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted garment display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Aluminium are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for showroom walls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted garment display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Garment Display Rack | Arya Insulation",
      description: "Explore the wall mounted garment display rack for presenting clothing along store walls. Contact Arya Insulation for product details.",
      slug: "wall-mounted-garment-display-rack",
      primaryKeyword: "wall mounted garment display rack",
      canonical: "/wall-mounted-garment-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Rolling Garment Rack", slug: "rolling-garment-rack", image: "/product/Rolling Garment Rack.webp", imageAlt: "Rolling garment rack for hanging and moving clothing within a retail store." },
      { title: "Saree Display Rack", slug: "saree-display-rack", image: "/product/Saree Display Rack.webp", imageAlt: "Saree display rack for presenting folded and draped sarees in a clothing store." },
      { title: "Innerwear Display Rack", slug: "innerwear-display-rack", image: "/product/Innerwear Display Rack.webp", imageAlt: "Innerwear display rack for organizing packaged undergarments." },
      { title: "Nesting Table Garment Display", slug: "nesting-table-garment-display", image: "/product/Nesting Table Garment Display.webp", imageAlt: "Nesting table garment display for presenting folded clothing and fashion accessories." },
    ],
  },
  {
    id: "rolling-garment-rack",
    slug: "rolling-garment-rack",
    title: "Rolling Garment Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Rolling Garment Rack.webp", imageAlt: "Rolling garment rack for hanging and moving clothing within a retail store.",
    gallery: ["/images/products/rolling-garment-rack.webp"],

    // Hero short description
    desc: "MS steel movable / rotating display unit by Arya Insulation Pvt Ltd, designed for exhibitions & stock movement. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Movable / rotating display unit",
      "Material": "MS steel primary structure; MS Chrome with Castors may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated or chrome finish, as selected",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Exhibitions & stock movement",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops rolling garment rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Chrome with Castors are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for exhibitions & stock movement. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the rolling garment rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Rolling Garment Rack | Arya Insulation",
      description: "Explore the rolling garment rack for moving and organising garments in clothing stores. Contact Arya Insulation for product details.",
      slug: "rolling-garment-rack",
      primaryKeyword: "rolling garment rack",
      canonical: "/rolling-garment-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Saree Display Rack", slug: "saree-display-rack", image: "/product/Saree Display Rack.webp", imageAlt: "Saree display rack for presenting folded and draped sarees in a clothing store." },
      { title: "Innerwear Display Rack", slug: "innerwear-display-rack", image: "/product/Innerwear Display Rack.webp", imageAlt: "Innerwear display rack for organizing packaged undergarments." },
      { title: "Nesting Table Garment Display", slug: "nesting-table-garment-display", image: "/product/Nesting Table Garment Display.webp", imageAlt: "Nesting table garment display for presenting folded clothing and fashion accessories." },
      { title: "Round Garment Display Rack", slug: "round-garment-display-rack", image: "/product/Round Garment Display Rack.webp", imageAlt: "Round garment display rack for displaying clothing around a central rail." },
    ],
  },
  {
    id: "saree-display-rack",
    slug: "saree-display-rack",
    title: "Saree Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Saree Display Rack.webp", imageAlt: "Saree display rack for presenting folded and draped sarees in a clothing store.",
    gallery: ["/images/products/saree-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for saree & ethnic wear shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Wood / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Saree & ethnic wear shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops saree display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for saree & ethnic wear shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the saree display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Saree Display Rack in Delhi | Arya Insulation",
      description: "Explore the saree display rack for organising sarees in clothing stores. Contact Arya Insulation for product details.",
      slug: "saree-display-rack",
      primaryKeyword: "saree display rack",
      canonical: "/saree-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Innerwear Display Rack", slug: "innerwear-display-rack", image: "/product/Innerwear Display Rack.webp", imageAlt: "Innerwear display rack for organizing packaged undergarments." },
      { title: "Nesting Table Garment Display", slug: "nesting-table-garment-display", image: "/product/Nesting Table Garment Display.webp", imageAlt: "Nesting table garment display for presenting folded clothing and fashion accessories." },
      { title: "Round Garment Display Rack", slug: "round-garment-display-rack", image: "/product/Round Garment Display Rack.webp", imageAlt: "Round garment display rack for displaying clothing around a central rail." },
      { title: "Two Way Garment Display Rack", slug: "two-way-garment-display-rack", image: "/product/Two Way Garment Display Rack.webp", imageAlt: "Two way garment display rack for presenting clothing on two sides." },
    ],
  },
  {
    id: "innerwear-display-rack",
    slug: "innerwear-display-rack",
    title: "Innerwear Display Rack",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Innerwear Display Rack.webp", imageAlt: "Innerwear display rack for organizing packaged undergarments.",
    gallery: ["/product/Innerwear Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for lingerie & innerwear stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Lingerie & innerwear stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops innerwear display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for lingerie & innerwear stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the innerwear display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Innerwear Display Rack | Arya Insulation",
      description: "Explore the innerwear display rack for organising innerwear in apparel stores. Contact Arya Insulation for product details.",
      slug: "innerwear-display-rack",
      primaryKeyword: "innerwear display rack",
      canonical: "/innerwear-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Nesting Table Garment Display", slug: "nesting-table-garment-display", image: "/product/Nesting Table Garment Display.webp", imageAlt: "Nesting table garment display for presenting folded clothing and fashion accessories." },
      { title: "Round Garment Display Rack", slug: "round-garment-display-rack", image: "/product/Round Garment Display Rack.webp", imageAlt: "Round garment display rack for displaying clothing around a central rail." },
      { title: "Two Way Garment Display Rack", slug: "two-way-garment-display-rack", image: "/product/Two Way Garment Display Rack.webp", imageAlt: "Two way garment display rack for presenting clothing on two sides." },
      { title: "Four Way Garment Display Rack", slug: "four-way-garment-display-rack", image: "/product/Four Way Garment Display Rack.webp", imageAlt: "Four way garment display rack for displaying clothing from multiple sides." },
    ],
  },
  {
    id: "nesting-table-garment-display",
    slug: "nesting-table-garment-display",
    title: "Nesting Table Garment Display",
    category: "Garment & Clothing Display Racks",
    eyebrow: "GARMENT & CLOTHING DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Nesting Table Garment Display.webp", imageAlt: "Nesting table garment display for presenting folded clothing and fashion accessories.",
    gallery: ["/images/product/Nesting Table Garment Display.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for premium apparel stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; Wood / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Premium apparel stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops nesting table garment display for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for premium apparel stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Rails, arms or hanging sections can be arranged for apparel",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the nesting table garment display. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Nesting Table Garment Display | Arya Insulation",
      description: "Explore the nesting table garment display for presenting folded garments in apparel stores. Contact Arya Insulation for product details.",
      slug: "nesting-table-garment-display",
      primaryKeyword: "nesting table garment display",
      canonical: "/nesting-table-garment-display",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Round Garment Display Rack", slug: "round-garment-display-rack", image: "/product/Round Garment Display Rack.webp", imageAlt: "Round garment display rack for displaying clothing around a central rail." },
      { title: "Two Way Garment Display Rack", slug: "two-way-garment-display-rack", image: "/product/Two Way Garment Display Rack.webp", imageAlt: "Two way garment display rack for presenting clothing on two sides." },
      { title: "Four Way Garment Display Rack", slug: "four-way-garment-display-rack", image: "/product/Four Way Garment Display Rack.webp", imageAlt: "Four way garment display rack for displaying clothing from multiple sides." },
      { title: "Single Rail Clothes Display Rack", slug: "single-rail-clothes-display-rack", image: "/product/Single Rail Clothes Display Rack.webp", imageAlt: "Single rail clothes display rack for hanging garments in a retail store." },
    ],
  },
  // ===================== Footwear & Shoe Display Racks =====================
  {
    id: "wall-mounted-shoe-display-rack",
    slug: "wall-mounted-shoe-display-rack",
    title: "Wall Mounted Shoe Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall.",
    gallery: ["/product/Wall Mounted Shoe Display Rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for footwear showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / Glass / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Footwear showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted shoe display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Glass / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for footwear showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted shoe display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Shoe Display Rack | Arya Insulation",
      description: "Explore the wall mounted shoe display rack for displaying shoes while using wall space. Contact Arya Insulation for product details.",
      slug: "wall-mounted-shoe-display-rack",
      primaryKeyword: "wall mounted shoe display rack",
      canonical: "/wall-mounted-shoe-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Floor Standing Shoe Display Rack", slug: "floor-standing-shoe-display-rack", image: "/product/Floor Standing Shoe Display Rack.webp", imageAlt: "Floor standing shoe display rack for presenting footwear in a store." },
      { title: "Glass & Acrylic Shelf Shoe Display Rack", slug: "glass-and-acrylic-shelf-shoe-display-rack", image: "/product/Glass%20%26%20Acrylic%20Shelf%20Shoe%20Display%20Rack.webp" },
      { title: "Shoe Display Rack", slug: "shoe-display-rack", image: "/product/Shoe Display Rack.webp", imageAlt: "Shoe display rack for presenting footwear in a retail store." },
      { title: "Sports Shoe Display Rack", slug: "sports-shoe-display-rack", image: "/product/Sports Shoe Display Rack.webp", imageAlt: "Sports shoe display rack for presenting athletic footwear in a shoe store." },
    ],
  },
  {
    id: "floor-standing-shoe-display-rack",
    slug: "floor-standing-shoe-display-rack",
    title: "Floor Standing Shoe Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Floor Standing Shoe Display Rack.webp", imageAlt: "Floor standing shoe display rack for presenting footwear in a store.",
    gallery: ["/product/Floor Standing Shoe Display Rack.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for footwear shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Footwear shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops floor standing shoe display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for footwear shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the floor standing shoe display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Floor Standing Shoe Display Rack | Arya Insulation",
      description: "Explore the floor standing shoe display rack for showcasing footwear in shoe shops. Contact Arya Insulation for product details.",
      slug: "floor-standing-shoe-display-rack",
      primaryKeyword: "floor standing shoe display rack",
      canonical: "/floor-standing-shoe-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Glass & Acrylic Shelf Shoe Display Rack", slug: "glass-and-acrylic-shelf-shoe-display-rack", image: "/product/Glass%20%26%20Acrylic%20Shelf%20Shoe%20Display%20Rack.webp" },
      { title: "Shoe Display Rack", slug: "shoe-display-rack", image: "/product/Shoe Display Rack.webp", imageAlt: "Shoe display rack for presenting footwear in a retail store." },
      { title: "Sports Shoe Display Rack", slug: "sports-shoe-display-rack", image: "/product/Sports Shoe Display Rack.webp", imageAlt: "Sports shoe display rack for presenting athletic footwear in a shoe store." },
      { title: "Ladies & Kids Footwear Display Rack", slug: "ladies-and-kids-footwear-display-rack", image: "/product/ladies-and-kids-footwear-display-rack.webp", imageAlt: "Ladies and kids footwear display rack for presenting shoes and sandals." },
    ],
  },
  
  {
    id: "shoe-display-rack",
    slug: "shoe-display-rack",
    title: "Shoe Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Shoe Display Rack.webp", imageAlt: "Shoe display rack for presenting footwear in a retail store.",
    gallery: ["/product/Shoe Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for boutique footwear stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Wood / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Boutique footwear stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops shoe display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for boutique footwear stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the shoe display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Shoe Display Rack in Delhi | Arya Insulation",
      description: "Explore the shoe display rack for showcasing footwear in shoe shops. Contact Arya Insulation for product details.",
      slug: "shoe-display-rack",
      primaryKeyword: "shoe display rack",
      canonical: "/shoe-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Sports Shoe Display Rack", slug: "sports-shoe-display-rack", image: "/product/Sports Shoe Display Rack.webp", imageAlt: "Sports shoe display rack for presenting athletic footwear in a shoe store." },
      { title: "Ladies & Kids Footwear Display Rack", slug: "ladies-and-kids-footwear-display-rack", image: "/product/ladies-and-kids-footwear-display-rack.webp", imageAlt: "Ladies and kids footwear display rack for presenting shoes and sandals." },
      { title: "Slipper & Chappal Display Rack", slug: "slipper-and-chappal-display-rack", image: "/product/slipper-and-chappal-display-rack.webp", imageAlt: "Slipper and chappal display rack for presenting casual footwear in a shop." },
      { title: "Socks Display Rack", slug: "socks-display-rack", image: "/product/Socks Display Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
    ],
  },
  {
    id: "sports-shoe-display-rack",
    slug: "sports-shoe-display-rack",
    title: "Sports Shoe Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Sports Shoe Display Rack.webp", imageAlt: "Sports shoe display rack for presenting athletic footwear in a shoe store.",
    gallery: ["/product/Sports Shoe Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for sports stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Slatwall may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Sports stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops sports shoe display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Slatwall are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for sports stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the sports shoe display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Sports Shoe Display Rack | Arya Insulation",
      description: "Explore the sports shoe display rack for showcasing sports footwear in shoe stores. Contact Arya Insulation for product details.",
      slug: "sports-shoe-display-rack",
      primaryKeyword: "sports shoe display rack",
      canonical: "/sports-shoe-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Ladies & Kids Footwear Display Rack", slug: "ladies-and-kids-footwear-display-rack", image: "/product/ladies-and-kids-footwear-display-rack.webp", imageAlt: "Ladies and kids footwear display rack for presenting shoes and sandals." },
      { title: "Slipper & Chappal Display Rack", slug: "slipper-and-chappal-display-rack", image: "/product/slipper-and-chappal-display-rack.webp", imageAlt: "Slipper and chappal display rack for presenting casual footwear in a shop." },
      { title: "Socks Display Rack", slug: "socks-display-rack", image: "/product/Socks Display Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
      { title: "Wall Mounted Shoe Display Rack", slug: "wall-mounted-shoe-display-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
    ],
  },
  {
    id: "ladies-and-kids-footwear-display-rack",
    slug: "ladies-and-kids-footwear-display-rack",
    title: "Ladies & Kids Footwear Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/ladies-and-kids-footwear-display-rack.webp", imageAlt: "Ladies and kids footwear display rack for presenting shoes and sandals.",
    gallery: ["/product/ladies-and-kids-footwear-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for ladies' sandals, heels, children's shoes and footwear sections. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Frame + Acrylic / MDF Shelves may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Ladies' sandals, heels, children's shoes and footwear sections",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops ladies & kids footwear display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Frame + Acrylic / MDF Shelves are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for ladies' sandals, heels, children's shoes and footwear sections. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the ladies & kids footwear display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Ladies & Kids Footwear Display Rack | Arya Insulation",
      description: "Explore the ladies & kids footwear display rack for displaying footwear for women and children. Contact Arya Insulation for product details.",
      slug: "ladies-and-kids-footwear-display-rack",
      primaryKeyword: "ladies & kids footwear display rack",
      canonical: "/ladies-and-kids-footwear-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Slipper & Chappal Display Rack", slug: "slipper-and-chappal-display-rack", image: "/product/slipper-and-chappal-display-rack.webp", imageAlt: "Slipper and chappal display rack for presenting casual footwear in a shop." },
      { title: "Socks Display Rack", slug: "socks-display-rack", image: "/product/Socks Display Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
      { title: "Wall Mounted Shoe Display Rack", slug: "wall-mounted-shoe-display-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Floor Standing Shoe Display Rack", slug: "floor-standing-shoe-display-rack", image: "/product/Floor Standing Shoe Display Rack.webp", imageAlt: "Floor standing shoe display rack for presenting footwear in a store." },
    ],
  },
  {
    id: "slipper-and-chappal-display-rack",
    slug: "slipper-and-chappal-display-rack",
    title: "Slipper & Chappal Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/slipper-and-chappal-display-rack.webp", imageAlt: "Slipper and chappal display rack for presenting casual footwear in a shop.",
    gallery: ["/product/slipper-and-chappal-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for footwear & general stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Footwear & general stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops slipper & chappal display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for footwear & general stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the slipper & chappal display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Slipper & Chappal Display Rack | Arya Insulation",
      description: "Explore the slipper & chappal display rack for organising slippers and chappals in footwear shops. Contact Arya Insulation for product details.",
      slug: "slipper-and-chappal-display-rack",
      primaryKeyword: "slipper & chappal display rack",
      canonical: "/slipper-and-chappal-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Socks Display Rack", slug: "socks-display-rack", image: "/product/Socks Display Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
      { title: "Wall Mounted Shoe Display Rack", slug: "wall-mounted-shoe-display-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Floor Standing Shoe Display Rack", slug: "floor-standing-shoe-display-rack", image: "/product/Floor Standing Shoe Display Rack.webp", imageAlt: "Floor standing shoe display rack for presenting footwear in a store." },
      { title: "Glass & Acrylic Shelf Shoe Display Rack", slug: "glass-and-acrylic-shelf-shoe-display-rack", image: "/product/Glass%20%26%20Acrylic%20Shelf%20Shoe%20Display%20Rack.webp" },
    ],
  },
  {
    id: "socks-display-rack",
    slug: "socks-display-rack",
    title: "Socks Display Rack",
    category: "Footwear & Shoe Display Racks",
    eyebrow: "FOOTWEAR & SHOE DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Socks Display Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks.",
    gallery: ["/product/Socks Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for footwear & apparel stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire / Slatwall Hooks may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Footwear & apparel stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops socks display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire / Slatwall Hooks are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for footwear & apparel stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Display levels planned for footwear pairs, boxes or accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the socks display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Socks Display Rack in New Delhi| Arya Insulation",
      description: "Explore the socks display rack for displaying socks in clothing and footwear stores. Contact Arya Insulation for product details.",
      slug: "socks-display-rack",
      primaryKeyword: "socks display rack",
      canonical: "/socks-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Shoe Display Rack", slug: "wall-mounted-shoe-display-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Floor Standing Shoe Display Rack", slug: "floor-standing-shoe-display-rack", image: "/product/Floor Standing Shoe Display Rack.webp", imageAlt: "Floor standing shoe display rack for presenting footwear in a store." },
      { title: "Glass & Acrylic Shelf Shoe Display Rack", slug: "glass-and-acrylic-shelf-shoe-display-rack", image: "/product/Glass%20%26%20Acrylic%20Shelf%20Shoe%20Display%20Rack.webp" },
      { title: "Shoe Display Rack", slug: "shoe-display-rack", image: "/product/Shoe Display Rack.webp", imageAlt: "Shoe display rack for presenting footwear in a retail store." },
    ],
  },
  // ===================== Pharmacy & Medical Store Racks =====================
  {
    id: "medical-store-wall-display-rack",
    slug: "medical-store-wall-display-rack",
    title: "Medical Store Wall Display Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products.",
    gallery: ["/product/Medical Store Wall Display Rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for chemist & pharmacy shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Chemist & pharmacy shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops medical store wall display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for chemist & pharmacy shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the medical store wall display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Medical Store Wall Display Rack | Arya Insulation",
      description: "Explore the medical store wall display rack for organising products in medical stores. Contact Arya Insulation for product details.",
      slug: "medical-store-wall-display-rack",
      primaryKeyword: "medical store wall display rack",
      canonical: "/medical-store-wall-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Pharmacy Gondola Display Rack", slug: "pharmacy-gondola-display-rack", image: "/product/Pharmacy Gondola Display Rack.webp", imageAlt: "Pharmacy gondola display rack for arranging healthcare and pharmacy products." },
      { title: "Medicine Drawer Storage Rack", slug: "medicine-drawer-storage-rack", image: "/product/Medicine Drawer Storage Rack.webp", imageAlt: "Medicine drawer storage rack for organizing pharmaceutical supplies." },
      { title: "Medicine Strip Storage Bin Rack", slug: "medicine-strip-storage-bin-rack", image: "/product/Medicine Strip Storage Bin Rack.webp", imageAlt: "Medicine strip storage bin rack for organizing packaged pharmaceutical strips." },
      { title: "Pharmacy Counter Display Rack", slug: "pharmacy-counter-display-rack", image: "/product/Pharmacy Counter Display Rack.webp", imageAlt: "Pharmacy counter display rack for small healthcare products near the checkout counter." },
    ],
  },
  {
    id: "pharmacy-gondola-display-rack",
    slug: "pharmacy-gondola-display-rack",
    title: "Pharmacy Gondola Display Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Pharmacy Gondola Display Rack.webp", imageAlt: "Pharmacy gondola display rack for arranging healthcare and pharmacy products.",
    gallery: ["/product/Pharmacy Gondola Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding floor display rack by Arya Insulation Pvt Ltd, designed for chain pharmacies. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding floor display rack",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Chain pharmacies",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops pharmacy gondola display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for chain pharmacies. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the pharmacy gondola display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Pharmacy Gondola Display Rack | Arya Insulation",
      description: "Explore the pharmacy gondola display rack for displaying medicines and healthcare products in pharmacies. Contact Arya Insulation for product details.",
      slug: "pharmacy-gondola-display-rack",
      primaryKeyword: "pharmacy gondola display rack",
      canonical: "/pharmacy-gondola-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Medicine Drawer Storage Rack", slug: "medicine-drawer-storage-rack", image: "/product/Medicine Drawer Storage Rack.webp", imageAlt: "Medicine drawer storage rack for organizing pharmaceutical supplies." },
      { title: "Medicine Strip Storage Bin Rack", slug: "medicine-strip-storage-bin-rack", image: "/product/Medicine Strip Storage Bin Rack.webp", imageAlt: "Medicine strip storage bin rack for organizing packaged pharmaceutical strips." },
      { title: "Pharmacy Counter Display Rack", slug: "pharmacy-counter-display-rack", image: "/product/Pharmacy Counter Display Rack.webp", imageAlt: "Pharmacy counter display rack for small healthcare products near the checkout counter." },
      { title: "Medicine Display Cabinet", slug: "medicine-display-cabinet", image: "/product/Medicine Display Cabinet.webp", imageAlt: "Medicine display cabinet for storing and presenting pharmaceutical products." },
    ],
  },
  {
    id: "medicine-drawer-storage-rack",
    slug: "medicine-drawer-storage-rack",
    title: "Medicine Drawer Storage Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medicine Drawer Storage Rack.webp", imageAlt: "Medicine drawer storage rack for organizing pharmaceutical supplies.",
    gallery: ["/product/Medicine Drawer Storage Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for pharmacy back storage. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Plastic Drawers may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Pharmacy back storage",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops medicine drawer storage rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Plastic Drawers are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for pharmacy back storage. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the medicine drawer storage rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Medicine Drawer Storage Rack | Arya Insulation",
      description: "Explore the medicine drawer storage rack for medicine storage in chemist shops. Contact Arya Insulation for product details.",
      slug: "medicine-drawer-storage-rack",
      primaryKeyword: "medicine drawer storage rack",
      canonical: "/medicine-drawer-storage-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Medicine Strip Storage Bin Rack", slug: "medicine-strip-storage-bin-rack", image: "/product/Medicine Strip Storage Bin Rack.webp", imageAlt: "Medicine strip storage bin rack for organizing packaged pharmaceutical strips." },
      { title: "Pharmacy Counter Display Rack", slug: "pharmacy-counter-display-rack", image: "/product/Pharmacy Counter Display Rack.webp", imageAlt: "Pharmacy counter display rack for small healthcare products near the checkout counter." },
      { title: "Medicine Display Cabinet", slug: "medicine-display-cabinet", image: "/product/Medicine Display Cabinet.webp", imageAlt: "Medicine display cabinet for storing and presenting pharmaceutical products." },
      { title: "Perforated Pharmacy Display Rack", slug: "perforated-pharmacy-display-rack", image: "/product/Perforated Pharmacy Display Rack.webp", imageAlt: "Perforated pharmacy display rack for arranging healthcare products and accessories." },
    ],
  },
  {
    id: "medicine-strip-storage-bin-rack",
    slug: "medicine-strip-storage-bin-rack",
    title: "Medicine Strip Storage Bin Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medicine Strip Storage Bin Rack.webp", imageAlt: "Medicine strip storage bin rack for organizing packaged pharmaceutical strips.",
    gallery: ["/product/Medicine Strip Storage Bin Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for chemist shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS + Plastic Bins may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Chemist shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops medicine strip storage bin rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS + Plastic Bins are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for chemist shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the medicine strip storage bin rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Medicine Strip Storage Bin Rack | Arya Insulation",
      description: "Explore the medicine strip storage bin rack for sorting medicine strips in pharmacy spaces. Contact Arya Insulation for product details.",
      slug: "medicine-strip-storage-bin-rack",
      primaryKeyword: "medicine strip storage bin rack",
      canonical: "/medicine-strip-storage-bin-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Pharmacy Counter Display Rack", slug: "pharmacy-counter-display-rack", image: "/product/Pharmacy Counter Display Rack.webp", imageAlt: "Pharmacy counter display rack for small healthcare products near the checkout counter." },
      { title: "Medicine Display Cabinet", slug: "medicine-display-cabinet", image: "/product/Medicine Display Cabinet.webp", imageAlt: "Medicine display cabinet for storing and presenting pharmaceutical products." },
      { title: "Perforated Pharmacy Display Rack", slug: "perforated-pharmacy-display-rack", image: "/product/Perforated Pharmacy Display Rack.webp", imageAlt: "Perforated pharmacy display rack for arranging healthcare products and accessories." },
      { title: "Surgical Items Display Rack", slug: "surgical-items-display-rack", image: "/product/Surgical Items Display Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies." },
    ],
  },
  {
    id: "pharmacy-counter-display-rack",
    slug: "pharmacy-counter-display-rack",
    title: "Pharmacy Counter Display Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Pharmacy Counter Display Rack.webp", imageAlt: "Pharmacy counter display rack for small healthcare products near the checkout counter.",
    gallery: ["/product/Pharmacy Counter Display Rack.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for pharmacy billing counter. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Pharmacy billing counter",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops pharmacy counter display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for pharmacy billing counter. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the pharmacy counter display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Pharmacy Counter Display Rack | Arya Insulation",
      description: "Explore the pharmacy counter display rack for organising pharmacy products at store counters. Contact Arya Insulation for product details.",
      slug: "pharmacy-counter-display-rack",
      primaryKeyword: "pharmacy counter display rack",
      canonical: "/pharmacy-counter-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Medicine Display Cabinet", slug: "medicine-display-cabinet", image: "/product/Medicine Display Cabinet.webp", imageAlt: "Medicine display cabinet for storing and presenting pharmaceutical products." },
      { title: "Perforated Pharmacy Display Rack", slug: "perforated-pharmacy-display-rack", image: "/product/Perforated Pharmacy Display Rack.webp", imageAlt: "Perforated pharmacy display rack for arranging healthcare products and accessories." },
      { title: "Surgical Items Display Rack", slug: "surgical-items-display-rack", image: "/product/Surgical Items Display Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies." },
      { title: "Countertop Healthcare Display Stand", slug: "countertop-healthcare-display-stand", image: "/product/Medical%20Store%20Wall%20Display%20Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
    ],
  },
  {
    id: "medicine-display-cabinet",
    slug: "medicine-display-cabinet",
    title: "Medicine Display Cabinet",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medicine Display Cabinet.webp", imageAlt: "Medicine display cabinet for storing and presenting pharmaceutical products.",
    gallery: ["/product/Medicine Display Cabinet.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for chemist shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Aluminium + Glass may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Chemist shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops medicine display cabinet for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Aluminium + Glass are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for chemist shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the medicine display cabinet. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Medicine Display Cabinet | Arya Insulation",
      description: "Explore the medicine display cabinet for organising medicines in chemist shops. Contact Arya Insulation for product details.",
      slug: "medicine-display-cabinet",
      primaryKeyword: "medicine display cabinet",
      canonical: "/medicine-display-cabinet",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Perforated Pharmacy Display Rack", slug: "perforated-pharmacy-display-rack", image: "/product/Perforated Pharmacy Display Rack.webp", imageAlt: "Perforated pharmacy display rack for arranging healthcare products and accessories." },
      { title: "Surgical Items Display Rack", slug: "surgical-items-display-rack", image: "/product/Surgical Items Display Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies." },
      { title: "Countertop Healthcare Display Stand", slug: "countertop-healthcare-display-stand", image: "/product/Medical%20Store%20Wall%20Display%20Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Medical Store Wall Display Rack", slug: "medical-store-wall-display-rack", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
    ],
  },
  {
    id: "perforated-pharmacy-display-rack",
    slug: "perforated-pharmacy-display-rack",
    title: "Perforated Pharmacy Display Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perforated Pharmacy Display Rack.webp", imageAlt: "Perforated pharmacy display rack for arranging healthcare products and accessories.",
    gallery: ["/product/Perforated Pharmacy Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for pharmacy hanging products. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Pharmacy hanging products",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops perforated pharmacy display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for pharmacy hanging products. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, bins or drawers can be arranged for healthcare products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the perforated pharmacy display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Perforated Pharmacy Display Rack | Arya Insulation",
      description: "Explore the perforated pharmacy display rack for displaying pharmacy products with peg and shelf options. Contact Arya Insulation for product details.",
      slug: "perforated-pharmacy-display-rack",
      primaryKeyword: "perforated pharmacy display rack",
      canonical: "/perforated-pharmacy-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Surgical Items Display Rack", slug: "surgical-items-display-rack", image: "/product/Surgical Items Display Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies." },
      { title: "Countertop Healthcare Display Stand", slug: "countertop-healthcare-display-stand", image: "/product/Medical%20Store%20Wall%20Display%20Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Medical Store Wall Display Rack", slug: "medical-store-wall-display-rack", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Pharmacy Gondola Display Rack", slug: "pharmacy-gondola-display-rack", image: "/product/Pharmacy Gondola Display Rack.webp", imageAlt: "Pharmacy gondola display rack for arranging healthcare and pharmacy products." },
    ],
  },
  {
    id: "surgical-items-display-rack",
    slug: "surgical-items-display-rack",
    title: "Surgical Items Display Rack",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Surgical Items Display Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies.",
    gallery: ["/product/Surgical Items Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for surgical & medical supply stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Surgical & medical supply stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops surgical items display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for surgical & medical supply stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the surgical items display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Surgical Items Display Rack | Arya Insulation",
      description: "Explore the surgical items display rack for organising surgical supplies in medical stores. Contact Arya Insulation for product details.",
      slug: "surgical-items-display-rack",
      primaryKeyword: "surgical items display rack",
      canonical: "/surgical-items-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Countertop Healthcare Display Stand", slug: "countertop-healthcare-display-stand", image: "/product/Medical%20Store%20Wall%20Display%20Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Medical Store Wall Display Rack", slug: "medical-store-wall-display-rack", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Pharmacy Gondola Display Rack", slug: "pharmacy-gondola-display-rack", image: "/product/Pharmacy Gondola Display Rack.webp", imageAlt: "Pharmacy gondola display rack for arranging healthcare and pharmacy products." },
      { title: "Medicine Drawer Storage Rack", slug: "medicine-drawer-storage-rack", image: "/product/Medicine Drawer Storage Rack.webp", imageAlt: "Medicine drawer storage rack for organizing pharmaceutical supplies." },
    ],
  },
  {
    id: "countertop-healthcare-display-stand",
    slug: "countertop-healthcare-display-stand",
    title: "Countertop Healthcare Display Stand",
    category: "Pharmacy & Medical Store Racks",
    eyebrow: "PHARMACY & MEDICAL STORE RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medical%20Store%20Wall%20Display%20Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products.",
    gallery: ["/images/products/countertop-healthcare-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for pharmacy counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic / MS Wire may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Pharmacy counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops countertop healthcare display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic / MS Wire are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for pharmacy counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the countertop healthcare display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Countertop Healthcare Display Stand | Arya Insulation",
      description: "Explore the countertop healthcare display stand for displaying healthcare products on retail counters. Contact Arya Insulation for product details.",
      slug: "countertop-healthcare-display-stand",
      primaryKeyword: "countertop healthcare display stand",
      canonical: "/countertop-healthcare-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Medical Store Wall Display Rack", slug: "medical-store-wall-display-rack", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Pharmacy Gondola Display Rack", slug: "pharmacy-gondola-display-rack", image: "/product/Pharmacy Gondola Display Rack.webp", imageAlt: "Pharmacy gondola display rack for arranging healthcare and pharmacy products." },
      { title: "Medicine Drawer Storage Rack", slug: "medicine-drawer-storage-rack", image: "/product/Medicine Drawer Storage Rack.webp", imageAlt: "Medicine drawer storage rack for organizing pharmaceutical supplies." },
      { title: "Medicine Strip Storage Bin Rack", slug: "medicine-strip-storage-bin-rack", image: "/product/Medicine Strip Storage Bin Rack.webp", imageAlt: "Medicine strip storage bin rack for organizing packaged pharmaceutical strips." },
    ],
  },
  // ===================== Mobile & Electronics Display Racks =====================
  {
    id: "mobile-accessories-display-rack",
    slug: "mobile-accessories-display-rack",
    title: "Mobile Accessories Display Rack",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items.",
    gallery: ["/images/products/mobile-accessories-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for mobile shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Mobile shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops mobile accessories display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for mobile shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the mobile accessories display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Mobile Accessories Display Rack | Arya Insulation",
      description: "Explore the mobile accessories display rack for displaying mobile accessories in retail stores. Contact Arya Insulation for product details.",
      slug: "mobile-accessories-display-rack",
      primaryKeyword: "mobile accessories display rack",
      canonical: "/mobile-accessories-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Slatwall Mobile Accessories Rack", slug: "slatwall-mobile-accessories-rack", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Revolving Mobile Accessories Stand", slug: "revolving-mobile-accessories-stand", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Earphone & Headphone Display Stand", slug: "earphone-and-headphone-display-stand", image: "/product/earphone-and-headphone-display-stand.webp", imageAlt: "Earphone and headphone display stand for showcasing audio accessories." },
      { title: "Smartwatch Display Stand", slug: "smartwatch-display-stand", image: "/electronics.webp", imageAlt: "Retail display fixtures for showcasing electronics and accessories in a store." },
    ],
  },
  {
    id: "slatwall-mobile-accessories-rack",
    slug: "slatwall-mobile-accessories-rack",
    title: "Slatwall Mobile Accessories Rack",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories.",
    gallery: ["/images/products/slatwall-mobile-accessories-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for mobile accessory shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MDF Slatwall + Hooks may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Mobile accessory shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops slatwall mobile accessories rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF Slatwall + Hooks are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for mobile accessory shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the slatwall mobile accessories rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Slatwall Mobile Accessories Rack | Arya Insulation",
      description: "Explore the slatwall mobile accessories rack for presenting mobile accessories on slatwall panels. Contact Arya Insulation for product details.",
      slug: "slatwall-mobile-accessories-rack",
      primaryKeyword: "slatwall mobile accessories rack",
      canonical: "/slatwall-mobile-accessories-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Revolving Mobile Accessories Stand", slug: "revolving-mobile-accessories-stand", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Earphone & Headphone Display Stand", slug: "earphone-and-headphone-display-stand", image: "/product/earphone-and-headphone-display-stand.webp", imageAlt: "Earphone and headphone display stand for showcasing audio accessories." },
      { title: "Smartwatch Display Stand", slug: "smartwatch-display-stand", image: "/electronics.webp", imageAlt: "Retail display fixtures for showcasing electronics and accessories in a store." },
      { title: "Mobile Phone Display Counter", slug: "mobile-phone-display-counter", image: "/product/Home%20Appliance%20Display%20Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
    ],
  },
  {
    id: "revolving-mobile-accessories-stand",
    slug: "revolving-mobile-accessories-stand",
    title: "Revolving Mobile Accessories Stand",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides.",
    gallery: ["/images/products/revolving-mobile-accessories-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for mobile shop counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Mobile shop counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops revolving mobile accessories stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for mobile shop counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the revolving mobile accessories stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Revolving Mobile Accessories Stand | Arya Insulation",
      description: "Explore the revolving mobile accessories stand for displaying mobile accessories in a compact retail footprint. Contact Arya Insulation for product details.",
      slug: "revolving-mobile-accessories-stand",
      primaryKeyword: "revolving mobile accessories stand",
      canonical: "/revolving-mobile-accessories-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Earphone & Headphone Display Stand", slug: "earphone-and-headphone-display-stand", image: "/product/earphone-and-headphone-display-stand.webp", imageAlt: "Earphone and headphone display stand for showcasing audio accessories." },
      { title: "Smartwatch Display Stand", slug: "smartwatch-display-stand", image: "/electronics.webp", imageAlt: "Retail display fixtures for showcasing electronics and accessories in a store." },
      { title: "Mobile Phone Display Counter", slug: "mobile-phone-display-counter", image: "/product/Home%20Appliance%20Display%20Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Tablet & Laptop Display Table", slug: "tablet-and-laptop-display-table", image: "/product/tablet-and-laptop-display-table.webp", imageAlt: "Display table for presenting tablets and laptops in an electronics store." },
    ],
  },
  {
    id: "earphone-and-headphone-display-stand",
    slug: "earphone-and-headphone-display-stand",
    title: "Earphone & Headphone Display Stand",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/earphone-and-headphone-display-stand.webp", imageAlt: "Earphone and headphone display stand for showcasing audio accessories.",
    gallery: ["/images/products/earphone-and-headphone-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for electronics stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electronics stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops earphone & headphone display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electronics stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the earphone & headphone display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Earphone & Headphone Display Stand | Arya Insulation",
      description: "Explore the earphone & headphone display stand for showcasing audio accessories in electronics shops. Contact Arya Insulation for product details.",
      slug: "earphone-and-headphone-display-stand",
      primaryKeyword: "earphone & headphone display stand",
      canonical: "/earphone-and-headphone-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Smartwatch Display Stand", slug: "smartwatch-display-stand", image: "/electronics.webp", imageAlt: "Retail display fixtures for showcasing electronics and accessories in a store." },
      { title: "Mobile Phone Display Counter", slug: "mobile-phone-display-counter", image: "/product/Home%20Appliance%20Display%20Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Tablet & Laptop Display Table", slug: "tablet-and-laptop-display-table", image: "/product/tablet-and-laptop-display-table.webp", imageAlt: "Display table for presenting tablets and laptops in an electronics store." },
      { title: "Electronics Gondola Display Rack", slug: "electronics-gondola-display-rack", image: "/product/Empty Cream Gondola Shelving in Supermarket.webp", imageAlt: "Empty Cream Gondola Shelving In Supermarket for organized product display in retail stores." },
    ],
  },
  {
    id: "smartwatch-display-stand",
    slug: "smartwatch-display-stand",
    title: "Smartwatch Display Stand",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/electronics.webp", imageAlt: "Retail display fixtures for showcasing electronics and accessories in a store.",
    gallery: ["/images/products/smartwatch-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for electronics & watch stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electronics & watch stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops smartwatch display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electronics & watch stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the smartwatch display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Smartwatch Display Stand | Arya Insulation",
      description: "Explore the smartwatch display stand for showcasing smartwatches in electronics stores. Contact Arya Insulation for product details.",
      slug: "smartwatch-display-stand",
      primaryKeyword: "smartwatch display stand",
      canonical: "/smartwatch-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Mobile Phone Display Counter", slug: "mobile-phone-display-counter", image: "/product/Home%20Appliance%20Display%20Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Tablet & Laptop Display Table", slug: "tablet-and-laptop-display-table", image: "/product/tablet-and-laptop-display-table.webp", imageAlt: "Display table for presenting tablets and laptops in an electronics store." },
      { title: "Electronics Gondola Display Rack", slug: "electronics-gondola-display-rack", image: "/product/Empty Cream Gondola Shelving in Supermarket.webp", imageAlt: "Empty Cream Gondola Shelving In Supermarket for organized product display in retail stores." },
      { title: "TV Display Wall Rack", slug: "tv-display-wall-rack", image: "/product/TV Display Wall Rack.webp", imageAlt: "TV display wall rack for showcasing televisions in an electronics showroom." },
    ],
  },
  {
    id: "mobile-phone-display-counter",
    slug: "mobile-phone-display-counter",
    title: "Mobile Phone Display Counter",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Home%20Appliance%20Display%20Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances.",
    gallery: ["/images/products/mobile-phone-display-counter.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for mobile showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Wood / MDF + Glass may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Mobile showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops mobile phone display counter for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / MDF + Glass are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for mobile showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the mobile phone display counter. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Mobile Phone Display Counter | Arya Insulation",
      description: "Explore the mobile phone display counter for presenting mobile phones in retail showrooms. Contact Arya Insulation for product details.",
      slug: "mobile-phone-display-counter",
      primaryKeyword: "mobile phone display counter",
      canonical: "/mobile-phone-display-counter",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Tablet & Laptop Display Table", slug: "tablet-and-laptop-display-table", image: "/product/tablet-and-laptop-display-table.webp", imageAlt: "Display table for presenting tablets and laptops in an electronics store." },
      { title: "Electronics Gondola Display Rack", slug: "electronics-gondola-display-rack", image: "/product/Empty Cream Gondola Shelving in Supermarket.webp", imageAlt: "Empty Cream Gondola Shelving In Supermarket for organized product display in retail stores." },
      { title: "TV Display Wall Rack", slug: "tv-display-wall-rack", image: "/product/TV Display Wall Rack.webp", imageAlt: "TV display wall rack for showcasing televisions in an electronics showroom." },
      { title: "Home Appliance Display Rack", slug: "home-appliance-display-rack", image: "/product/Home Appliance Display Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
    ],
  },
  {
    id: "tablet-and-laptop-display-table",
    slug: "tablet-and-laptop-display-table",
    title: "Tablet & Laptop Display Table",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/tablet-and-laptop-display-table.webp", imageAlt: "Display table for presenting tablets and laptops in an electronics store.",
    gallery: ["/images/products/tablet-and-laptop-display-table.webp"],

    // Hero short description
    desc: "MS steel freestanding display table by Arya Insulation Pvt Ltd, designed for electronics showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding display table",
      "Material": "MS steel primary structure; MDF / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electronics showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops tablet & laptop display table for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electronics showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the tablet & laptop display table. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Tablet & Laptop Display Table | Arya Insulation",
      description: "Explore the tablet & laptop display table for presenting tablets and laptops in electronics stores. Contact Arya Insulation for product details.",
      slug: "tablet-and-laptop-display-table",
      primaryKeyword: "tablet & laptop display table",
      canonical: "/tablet-and-laptop-display-table",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Electronics Gondola Display Rack", slug: "electronics-gondola-display-rack", image: "/product/Empty Cream Gondola Shelving in Supermarket.webp", imageAlt: "Empty Cream Gondola Shelving In Supermarket for organized product display in retail stores." },
      { title: "TV Display Wall Rack", slug: "tv-display-wall-rack", image: "/product/TV Display Wall Rack.webp", imageAlt: "TV display wall rack for showcasing televisions in an electronics showroom." },
      { title: "Home Appliance Display Rack", slug: "home-appliance-display-rack", image: "/product/Home Appliance Display Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Mobile Accessories Display Rack", slug: "mobile-accessories-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
    ],
  },
  {
    id: "electronics-gondola-display-rack",
    slug: "electronics-gondola-display-rack",
    title: "Electronics Gondola Display Rack",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Empty Cream Gondola Shelving in Supermarket.webp", imageAlt: "Empty Cream Gondola Shelving In Supermarket for organized product display in retail stores.",
    gallery: ["/images/products/electronics-gondola-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding floor display rack by Arya Insulation Pvt Ltd, designed for electronics hypermarkets. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding floor display rack",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electronics hypermarkets",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops electronics gondola display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electronics hypermarkets. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the electronics gondola display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Electronics Gondola Display Rack | Arya Insulation",
      description: "Explore the electronics gondola display rack for displaying electronic products in retail showrooms. Contact Arya Insulation for product details.",
      slug: "electronics-gondola-display-rack",
      primaryKeyword: "electronics gondola display rack",
      canonical: "/electronics-gondola-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "TV Display Wall Rack", slug: "tv-display-wall-rack", image: "/product/TV Display Wall Rack.webp", imageAlt: "TV display wall rack for showcasing televisions in an electronics showroom." },
      { title: "Home Appliance Display Rack", slug: "home-appliance-display-rack", image: "/product/Home Appliance Display Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Mobile Accessories Display Rack", slug: "mobile-accessories-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Slatwall Mobile Accessories Rack", slug: "slatwall-mobile-accessories-rack", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
    ],
  },
  {
    id: "tv-display-wall-rack",
    slug: "tv-display-wall-rack",
    title: "TV Display Wall Rack",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/TV Display Wall Rack.webp", imageAlt: "TV display wall rack for showcasing televisions in an electronics showroom.",
    gallery: ["/product/TV Display Wall Rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for electronics showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electronics showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops tv display wall rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electronics showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the tv display wall rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "TV Display Wall Rack in New Delhi | Arya Insulation",
      description: "Explore the tv display wall rack for displaying televisions in electronics showrooms. Contact Arya Insulation for product details.",
      slug: "tv-display-wall-rack",
      primaryKeyword: "tv display wall rack",
      canonical: "/tv-display-wall-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Home Appliance Display Rack", slug: "home-appliance-display-rack", image: "/product/Home Appliance Display Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances." },
      { title: "Mobile Accessories Display Rack", slug: "mobile-accessories-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Slatwall Mobile Accessories Rack", slug: "slatwall-mobile-accessories-rack", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Revolving Mobile Accessories Stand", slug: "revolving-mobile-accessories-stand", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
    ],
  },
  {
    id: "home-appliance-display-rack",
    slug: "home-appliance-display-rack",
    title: "Home Appliance Display Rack",
    category: "Mobile & Electronics Display Racks",
    eyebrow: "MOBILE & ELECTRONICS DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Home Appliance Display Rack.webp", imageAlt: "Home appliance display rack for organizing and showcasing household appliances.",
    gallery: ["/product/Home Appliance Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for appliance stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Appliance stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops home appliance display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for appliance stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the home appliance display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Home Appliance Display Rack | Arya Insulation",
      description: "Explore the home appliance display rack for presenting home appliances in retail showrooms. Contact Arya Insulation for product details.",
      slug: "home-appliance-display-rack",
      primaryKeyword: "home appliance display rack",
      canonical: "/home-appliance-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Mobile Accessories Display Rack", slug: "mobile-accessories-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Slatwall Mobile Accessories Rack", slug: "slatwall-mobile-accessories-rack", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Revolving Mobile Accessories Stand", slug: "revolving-mobile-accessories-stand", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Earphone & Headphone Display Stand", slug: "earphone-and-headphone-display-stand", image: "/product/earphone-and-headphone-display-stand.webp", imageAlt: "Earphone and headphone display stand for showcasing audio accessories." },
    ],
  },
  // ===================== Cosmetic, Beauty & Accessories Display Racks =====================
  {
    id: "cosmetic-display-rack",
    slug: "cosmetic-display-rack",
    title: "Cosmetic Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products.",
    gallery: ["/images/products/cosmetic-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for cosmetic shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Cosmetic shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops cosmetic display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for cosmetic shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the cosmetic display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Cosmetic Display Rack | Arya Insulation",
      description: "Explore the cosmetic display rack for presenting cosmetics in beauty stores. Contact Arya Insulation for product details.",
      slug: "cosmetic-display-rack",
      primaryKeyword: "cosmetic display rack",
      canonical: "/cosmetic-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Cosmetic Display Rack", slug: "wall-mounted-cosmetic-display-rack", image: "/product/Wall Mounted Cosmetic Display Rack.webp", imageAlt: "Wall mounted cosmetic display rack for arranging makeup and beauty products." },
      { title: "Cosmetic Display Stand", slug: "cosmetic-display-stand", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Countertop Cosmetic Display Stand", slug: "countertop-cosmetic-display-stand", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Makeup Counter Display Unit", slug: "makeup-counter-display-unit", image: "/product/Makeup Counter Display Unit.webp", imageAlt: "Makeup counter display unit for presenting cosmetics and beauty products." },
    ],
  },
  {
    id: "wall-mounted-cosmetic-display-rack",
    slug: "wall-mounted-cosmetic-display-rack",
    title: "Wall Mounted Cosmetic Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Cosmetic Display Rack.webp", imageAlt: "Wall mounted cosmetic display rack for arranging makeup and beauty products.",
    gallery: ["/images/products/wall-mounted-cosmetic-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for beauty stores & malls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MDF / Aluminium + LED may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Beauty stores & malls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted cosmetic display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF / Aluminium + LED are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for beauty stores & malls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted cosmetic display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Cosmetic Display Rack | Arya Insulation",
      description: "Explore the wall mounted cosmetic display rack for displaying cosmetics on retail walls. Contact Arya Insulation for product details.",
      slug: "wall-mounted-cosmetic-display-rack",
      primaryKeyword: "wall mounted cosmetic display rack",
      canonical: "/wall-mounted-cosmetic-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Cosmetic Display Stand", slug: "cosmetic-display-stand", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Countertop Cosmetic Display Stand", slug: "countertop-cosmetic-display-stand", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Makeup Counter Display Unit", slug: "makeup-counter-display-unit", image: "/product/Makeup Counter Display Unit.webp", imageAlt: "Makeup counter display unit for presenting cosmetics and beauty products." },
      { title: "Perfume Display Rack", slug: "perfume-display-rack", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
    ],
  },
  {
    id: "cosmetic-display-stand",
    slug: "cosmetic-display-stand",
    title: "Cosmetic Display Stand",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products.",
    gallery: ["/images/products/cosmetic-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for cosmetic shop counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Cosmetic shop counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops cosmetic display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for cosmetic shop counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the cosmetic display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Cosmetic Display Stand | Arya Insulation",
      description: "Explore the cosmetic display stand for displaying beauty products in stores. Contact Arya Insulation for product details.",
      slug: "cosmetic-display-stand",
      primaryKeyword: "cosmetic display stand",
      canonical: "/cosmetic-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Countertop Cosmetic Display Stand", slug: "countertop-cosmetic-display-stand", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Makeup Counter Display Unit", slug: "makeup-counter-display-unit", image: "/product/Makeup Counter Display Unit.webp", imageAlt: "Makeup counter display unit for presenting cosmetics and beauty products." },
      { title: "Perfume Display Rack", slug: "perfume-display-rack", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Skin Care Products Display Rack", slug: "skin-care-products-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
    ],
  },
  {
    id: "countertop-cosmetic-display-stand",
    slug: "countertop-cosmetic-display-stand",
    title: "Countertop Cosmetic Display Stand",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products.",
    gallery: ["/images/products/countertop-cosmetic-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for billing counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Billing counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops countertop cosmetic display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for billing counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the countertop cosmetic display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Countertop Cosmetic Display Stand | Arya Insulation",
      description: "Explore the countertop cosmetic display stand for presenting cosmetics on retail counters. Contact Arya Insulation for product details.",
      slug: "countertop-cosmetic-display-stand",
      primaryKeyword: "countertop cosmetic display stand",
      canonical: "/countertop-cosmetic-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Makeup Counter Display Unit", slug: "makeup-counter-display-unit", image: "/product/Makeup Counter Display Unit.webp", imageAlt: "Makeup counter display unit for presenting cosmetics and beauty products." },
      { title: "Perfume Display Rack", slug: "perfume-display-rack", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Skin Care Products Display Rack", slug: "skin-care-products-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Salon & Hair Care Products Display Rack", slug: "salon-and-hair-care-products-display-rack", image: "/product/salon-and-hair-care-products-display-rack.webp", imageAlt: "Salon and hair care products display rack for arranging shampoos and beauty supplies." },
    ],
  },
  {
    id: "makeup-counter-display-unit",
    slug: "makeup-counter-display-unit",
    title: "Makeup Counter Display Unit",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Makeup Counter Display Unit.webp", imageAlt: "Makeup counter display unit for presenting cosmetics and beauty products.",
    gallery: ["/product/Makeup Counter Display Unit.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for beauty stores & malls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MDF / Wood + Glass may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Beauty stores & malls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops makeup counter display unit for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF / Wood + Glass are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for beauty stores & malls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the makeup counter display unit. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Makeup Counter Display Unit | Arya Insulation",
      description: "Explore the makeup counter display unit for presenting makeup products at retail counters. Contact Arya Insulation for product details.",
      slug: "makeup-counter-display-unit",
      primaryKeyword: "makeup counter display unit",
      canonical: "/makeup-counter-display-unit",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Perfume Display Rack", slug: "perfume-display-rack", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Skin Care Products Display Rack", slug: "skin-care-products-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Salon & Hair Care Products Display Rack", slug: "salon-and-hair-care-products-display-rack", image: "/product/salon-and-hair-care-products-display-rack.webp", imageAlt: "Salon and hair care products display rack for arranging shampoos and beauty supplies." },
      { title: "Imitation Jewellery Display Rack", slug: "imitation-jewellery-display-rack", image: "/product/Imitation Jewellery Display Rack.webp", imageAlt: "Imitation jewellery display rack for presenting fashion jewellery in a retail shop." },
    ],
  },
  {
    id: "perfume-display-rack",
    slug: "perfume-display-rack",
    title: "Perfume Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store.",
    gallery: ["/images/products/perfume-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for perfume & gift stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Glass / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Perfume & gift stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops perfume display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Glass / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for perfume & gift stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the perfume display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Perfume Display Rack in Delhi | Arya Insulation",
      description: "Explore the perfume display rack for displaying fragrances in beauty and retail stores. Contact Arya Insulation for product details.",
      slug: "perfume-display-rack",
      primaryKeyword: "perfume display rack",
      canonical: "/perfume-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Skin Care Products Display Rack", slug: "skin-care-products-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Salon & Hair Care Products Display Rack", slug: "salon-and-hair-care-products-display-rack", image: "/product/salon-and-hair-care-products-display-rack.webp", imageAlt: "Salon and hair care products display rack for arranging shampoos and beauty supplies." },
      { title: "Imitation Jewellery Display Rack", slug: "imitation-jewellery-display-rack", image: "/product/Imitation Jewellery Display Rack.webp", imageAlt: "Imitation jewellery display rack for presenting fashion jewellery in a retail shop." },
      { title: "Sunglasses & Optical Display Stand", slug: "sunglasses-and-optical-display-stand", image: "/product/sunglasses-and-optical-display-stand.webp", imageAlt: "Sunglasses and optical display stand for presenting eyewear in a retail store." },
    ],
  },
  {
    id: "skin-care-products-display-rack",
    slug: "skin-care-products-display-rack",
    title: "Skin Care Products Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages.",
    gallery: ["/images/products/skin-care-products-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for beauty & pharmacy stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Beauty & pharmacy stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops skin care products display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for beauty & pharmacy stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the skin care products display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Skin Care Products Display Rack | Arya Insulation",
      description: "Explore the skin care products display rack for displaying skincare products in beauty stores. Contact Arya Insulation for product details.",
      slug: "skin-care-products-display-rack",
      primaryKeyword: "skin care products display rack",
      canonical: "/skin-care-products-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Salon & Hair Care Products Display Rack", slug: "salon-and-hair-care-products-display-rack", image: "/product/salon-and-hair-care-products-display-rack.webp", imageAlt: "Salon and hair care products display rack for arranging shampoos and beauty supplies." },
      { title: "Imitation Jewellery Display Rack", slug: "imitation-jewellery-display-rack", image: "/product/Imitation Jewellery Display Rack.webp", imageAlt: "Imitation jewellery display rack for presenting fashion jewellery in a retail shop." },
      { title: "Sunglasses & Optical Display Stand", slug: "sunglasses-and-optical-display-stand", image: "/product/sunglasses-and-optical-display-stand.webp", imageAlt: "Sunglasses and optical display stand for presenting eyewear in a retail store." },
      { title: "Cosmetic Display Rack", slug: "cosmetic-display-rack", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
    ],
  },
  {
    id: "salon-and-hair-care-products-display-rack",
    slug: "salon-and-hair-care-products-display-rack",
    title: "Salon & Hair Care Products Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/salon-and-hair-care-products-display-rack.webp", imageAlt: "Salon and hair care products display rack for arranging shampoos and beauty supplies.",
    gallery: ["/product/salon-and-hair-care-products-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for salons & spas. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Salons & spas",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops salon & hair care products display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for salons & spas. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the salon & hair care products display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Salon & Hair Care Products Display Rack | Arya Insulation",
      description: "Explore the salon & hair care products display rack for presenting salon and hair-care products. Contact Arya Insulation for product details.",
      slug: "salon-and-hair-care-products-display-rack",
      primaryKeyword: "salon & hair care products display rack",
      canonical: "/salon-and-hair-care-products-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Imitation Jewellery Display Rack", slug: "imitation-jewellery-display-rack", image: "/product/Imitation Jewellery Display Rack.webp", imageAlt: "Imitation jewellery display rack for presenting fashion jewellery in a retail shop." },
      { title: "Sunglasses & Optical Display Stand", slug: "sunglasses-and-optical-display-stand", image: "/product/sunglasses-and-optical-display-stand.webp", imageAlt: "Sunglasses and optical display stand for presenting eyewear in a retail store." },
      { title: "Cosmetic Display Rack", slug: "cosmetic-display-rack", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Wall Mounted Cosmetic Display Rack", slug: "wall-mounted-cosmetic-display-rack", image: "/product/Wall Mounted Cosmetic Display Rack.webp", imageAlt: "Wall mounted cosmetic display rack for arranging makeup and beauty products." },
    ],
  },
  {
    id: "imitation-jewellery-display-rack",
    slug: "imitation-jewellery-display-rack",
    title: "Imitation Jewellery Display Rack",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Imitation Jewellery Display Rack.webp", imageAlt: "Imitation jewellery display rack for presenting fashion jewellery in a retail shop.",
    gallery: ["/images/products/imitation-jewellery-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for fancy & artificial jewellery stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Fancy & artificial jewellery stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops imitation jewellery display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for fancy & artificial jewellery stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Compact display sections for cosmetics and small accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the imitation jewellery display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Imitation Jewellery Display Rack | Arya Insulation",
      description: "Explore the imitation jewellery display rack for presenting fashion jewellery in retail stores. Contact Arya Insulation for product details.",
      slug: "imitation-jewellery-display-rack",
      primaryKeyword: "imitation jewellery display rack",
      canonical: "/imitation-jewellery-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Sunglasses & Optical Display Stand", slug: "sunglasses-and-optical-display-stand", image: "/product/sunglasses-and-optical-display-stand.webp", imageAlt: "Sunglasses and optical display stand for presenting eyewear in a retail store." },
      { title: "Cosmetic Display Rack", slug: "cosmetic-display-rack", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Wall Mounted Cosmetic Display Rack", slug: "wall-mounted-cosmetic-display-rack", image: "/product/Wall Mounted Cosmetic Display Rack.webp", imageAlt: "Wall mounted cosmetic display rack for arranging makeup and beauty products." },
      { title: "Cosmetic Display Stand", slug: "cosmetic-display-stand", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
    ],
  },
  {
    id: "sunglasses-and-optical-display-stand",
    slug: "sunglasses-and-optical-display-stand",
    title: "Sunglasses & Optical Display Stand",
    category: "Cosmetic, Beauty & Accessories Display Racks",
    eyebrow: "COSMETIC, BEAUTY & ACCESSORIES DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/sunglasses-and-optical-display-stand.webp", imageAlt: "Sunglasses and optical display stand for presenting eyewear in a retail store.",
    gallery: ["/product/sunglasses-and-optical-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for optical shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Optical shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops sunglasses & optical display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for optical shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the sunglasses & optical display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Sunglasses & Optical Display Stand | Arya Insulation",
      description: "Explore the sunglasses & optical display stand for presenting eyewear in optical stores. Contact Arya Insulation for product details.",
      slug: "sunglasses-and-optical-display-stand",
      primaryKeyword: "sunglasses & optical display stand",
      canonical: "/sunglasses-and-optical-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Cosmetic Display Rack", slug: "cosmetic-display-rack", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
      { title: "Wall Mounted Cosmetic Display Rack", slug: "wall-mounted-cosmetic-display-rack", image: "/product/Wall Mounted Cosmetic Display Rack.webp", imageAlt: "Wall mounted cosmetic display rack for arranging makeup and beauty products." },
      { title: "Cosmetic Display Stand", slug: "cosmetic-display-stand", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Countertop Cosmetic Display Stand", slug: "countertop-cosmetic-display-stand", image: "/product/Cosmetic Display Rack.webp", imageAlt: "Cosmetic display rack for organizing and showcasing beauty products." },
    ],
  },
  // ===================== Bakery, Snacks & Confectionery Display Racks =====================
  {
    id: "bakery-bread-display-rack",
    slug: "bakery-bread-display-rack",
    title: "Bakery Bread Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories.",
    gallery: ["/product/Perforated Pegboard Wall Panel.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bakeries. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakeries",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops bakery bread display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakeries. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the bakery bread display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Bakery Bread Display Rack | Arya Insulation",
      description: "Explore the bakery bread display rack for displaying bread in bakeries and food stores. Contact Arya Insulation for product details.",
      slug: "bakery-bread-display-rack",
      primaryKeyword: "bakery bread display rack",
      canonical: "/bakery-bread-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Cake Display Rack", slug: "cake-display-rack", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Cup Cake Display Stand", slug: "cup-cake-display-stand", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Countertop Bread Basket Stand", slug: "countertop-bread-basket-stand", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Rusk & Toast Display Rack", slug: "rusk-and-toast-display-rack", image: "/product/rusk-and-toast-display-rack.webp", imageAlt: "Rusk and toast display rack for arranging packaged bakery products." },
    ],
  },
  {
    id: "cake-display-rack",
    slug: "cake-display-rack",
    title: "Cake Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products.",
    gallery: ["/images/products/cake-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bakeries & cake shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; SS / Glass may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakeries & cake shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops cake display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. SS / Glass are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakeries & cake shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the cake display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Cake Display Rack in New Delhi | Arya Insulation",
      description: "Explore the cake display rack for presenting cakes in bakeries and cake shops. Contact Arya Insulation for product details.",
      slug: "cake-display-rack",
      primaryKeyword: "cake display rack",
      canonical: "/cake-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Cup Cake Display Stand", slug: "cup-cake-display-stand", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Countertop Bread Basket Stand", slug: "countertop-bread-basket-stand", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Rusk & Toast Display Rack", slug: "rusk-and-toast-display-rack", image: "/product/rusk-and-toast-display-rack.webp", imageAlt: "Rusk and toast display rack for arranging packaged bakery products." },
      { title: "Biscuit & Cookie Display Rack", slug: "biscuit-and-cookie-display-rack", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
    ],
  },
  {
    id: "cup-cake-display-stand",
    slug: "cup-cake-display-stand",
    title: "Cup Cake Display Stand",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items.",
    gallery: ["/images/products/cup-cake-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for bakeries & cafes. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakeries & cafes",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops cup cake display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakeries & cafes. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the cup cake display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Cup Cake Display Stand | Arya Insulation",
      description: "Explore the cup cake display stand for presenting cupcakes in bakeries and cafes. Contact Arya Insulation for product details.",
      slug: "cup-cake-display-stand",
      primaryKeyword: "cup cake display stand",
      canonical: "/cup-cake-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Countertop Bread Basket Stand", slug: "countertop-bread-basket-stand", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
      { title: "Rusk & Toast Display Rack", slug: "rusk-and-toast-display-rack", image: "/product/rusk-and-toast-display-rack.webp", imageAlt: "Rusk and toast display rack for arranging packaged bakery products." },
      { title: "Biscuit & Cookie Display Rack", slug: "biscuit-and-cookie-display-rack", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Namkeen & Snacks Display Rack", slug: "namkeen-and-snacks-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
    ],
  },
  {
    id: "countertop-bread-basket-stand",
    slug: "countertop-bread-basket-stand",
    title: "Countertop Bread Basket Stand",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products.",
    gallery: ["/images/products/countertop-bread-basket-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for bakery counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS Wire / Cane may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakery counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops countertop bread basket stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire / Cane are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakery counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the countertop bread basket stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Countertop Bread Basket Stand | Arya Insulation",
      description: "Explore the countertop bread basket stand for displaying bread and bakery items on counters. Contact Arya Insulation for product details.",
      slug: "countertop-bread-basket-stand",
      primaryKeyword: "countertop bread basket stand",
      canonical: "/countertop-bread-basket-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Rusk & Toast Display Rack", slug: "rusk-and-toast-display-rack", image: "/product/rusk-and-toast-display-rack.webp", imageAlt: "Rusk and toast display rack for arranging packaged bakery products." },
      { title: "Biscuit & Cookie Display Rack", slug: "biscuit-and-cookie-display-rack", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Namkeen & Snacks Display Rack", slug: "namkeen-and-snacks-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chips Display Rack", slug: "chips-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
    ],
  },
  {
    id: "rusk-and-toast-display-rack",
    slug: "rusk-and-toast-display-rack",
    title: "Rusk & Toast Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/rusk-and-toast-display-rack.webp", imageAlt: "Rusk and toast display rack for arranging packaged bakery products.",
    gallery: ["/product/rusk-and-toast-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bakeries & kirana. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakeries & kirana",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops rusk & toast display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakeries & kirana. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the rusk & toast display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Rusk & Toast Display Rack in Delhi| Arya Insulation",
      description: "Explore the rusk & toast display rack for presenting rusk and toast packets in stores. Contact Arya Insulation for product details.",
      slug: "rusk-and-toast-display-rack",
      primaryKeyword: "rusk & toast display rack",
      canonical: "/rusk-and-toast-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Biscuit & Cookie Display Rack", slug: "biscuit-and-cookie-display-rack", image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides." },
      { title: "Namkeen & Snacks Display Rack", slug: "namkeen-and-snacks-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chips Display Rack", slug: "chips-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chocolate & Candy Confectionery Display Stand", slug: "chocolate-and-candy-confectionery-display-stand", image: "/product/chocolate-and-candy-confectionery-display-stand.webp", imageAlt: "Chocolate and candy confectionery display stand for packaged sweets and treats." },
    ],
  },
  {
    id: "biscuit-and-cookie-display-rack",
    slug: "biscuit-and-cookie-display-rack",
    title: "Biscuit & Cookie Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Revolving Mobile Accessories Stand.webp", imageAlt: "Revolving mobile accessories stand for displaying phone accessories from multiple sides.",
    gallery: ["/product/Biscuit & Cookie Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bakeries & general stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bakeries & general stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops biscuit & cookie display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bakeries & general stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the biscuit & cookie display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Biscuit & Cookie Display Rack | Arya Insulation",
      description: "Explore the biscuit & cookie display rack for displaying biscuits and cookies in retail stores. Contact Arya Insulation for product details.",
      slug: "biscuit-and-cookie-display-rack",
      primaryKeyword: "biscuit & cookie display rack",
      canonical: "/biscuit-and-cookie-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Namkeen & Snacks Display Rack", slug: "namkeen-and-snacks-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chips Display Rack", slug: "chips-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chocolate & Candy Confectionery Display Stand", slug: "chocolate-and-candy-confectionery-display-stand", image: "/product/chocolate-and-candy-confectionery-display-stand.webp", imageAlt: "Chocolate and candy confectionery display stand for packaged sweets and treats." },
      { title: "Bakery Bread Display Rack", slug: "bakery-bread-display-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
    ],
  },
  {
    id: "namkeen-and-snacks-display-rack",
    slug: "namkeen-and-snacks-display-rack",
    title: "Namkeen & Snacks Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks.",
    gallery: ["/product/namkeen-and-snacks-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for sweet & namkeen shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Sweet & namkeen shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops namkeen & snacks display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for sweet & namkeen shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the namkeen & snacks display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Namkeen & Snacks Display Rack | Arya Insulation",
      description: "Explore the namkeen & snacks display rack for presenting namkeen and packaged snacks in shops. Contact Arya Insulation for product details.",
      slug: "namkeen-and-snacks-display-rack",
      primaryKeyword: "namkeen & snacks display rack",
      canonical: "/namkeen-and-snacks-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Chips Display Rack", slug: "chips-display-rack", image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks." },
      { title: "Chocolate & Candy Confectionery Display Stand", slug: "chocolate-and-candy-confectionery-display-stand", image: "/product/chocolate-and-candy-confectionery-display-stand.webp", imageAlt: "Chocolate and candy confectionery display stand for packaged sweets and treats." },
      { title: "Bakery Bread Display Rack", slug: "bakery-bread-display-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Cake Display Rack", slug: "cake-display-rack", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
    ],
  },
  {
    id: "chips-display-rack",
    slug: "chips-display-rack",
    title: "Chips Display Rack",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/namkeen-and-snacks-display-rack.webp", imageAlt: "Namkeen and snacks display rack for presenting packaged savoury snacks.",
    gallery: ["/product/chips-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for general & kirana stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "General & kirana stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops chips display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for general & kirana stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the chips display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Chips Display Rack in Delhi | Arya Insulation",
      description: "Explore the chips display rack for displaying packaged chips in shops. Contact Arya Insulation for product details.",
      slug: "chips-display-rack",
      primaryKeyword: "chips display rack",
      canonical: "/chips-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Chocolate & Candy Confectionery Display Stand", slug: "chocolate-and-candy-confectionery-display-stand", image: "/product/chocolate-and-candy-confectionery-display-stand.webp", imageAlt: "Chocolate and candy confectionery display stand for packaged sweets and treats." },
      { title: "Bakery Bread Display Rack", slug: "bakery-bread-display-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Cake Display Rack", slug: "cake-display-rack", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Cup Cake Display Stand", slug: "cup-cake-display-stand", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
    ],
  },
  {
    id: "chocolate-and-candy-confectionery-display-stand",
    slug: "chocolate-and-candy-confectionery-display-stand",
    title: "Chocolate & Candy Confectionery Display Stand",
    category: "Bakery, Snacks & Confectionery Display Racks",
    eyebrow: "BAKERY, SNACKS & CONFECTIONERY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/chocolate-and-candy-confectionery-display-stand.webp", imageAlt: "Chocolate and candy confectionery display stand for packaged sweets and treats.",
    gallery: ["/product/chocolate-and-candy-confectionery-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for chocolates, candies, toffees and confectionery products. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Chocolates, candies, toffees and confectionery products",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops chocolate & candy confectionery display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for chocolates, candies, toffees and confectionery products. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the chocolate & candy confectionery display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Chocolate & Candy Confectionery Display Stand",
      description: "Explore the chocolate & candy confectionery display stand for displaying sweets and confectionery at retail counters. Contact Arya Insulation for product details.",
      slug: "chocolate-and-candy-confectionery-display-stand",
      primaryKeyword: "chocolate & candy confectionery display stand",
      canonical: "/chocolate-and-candy-confectionery-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Bakery Bread Display Rack", slug: "bakery-bread-display-rack", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Cake Display Rack", slug: "cake-display-rack", image: "/product/Cosmetic Display Stand (1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Cup Cake Display Stand", slug: "cup-cake-display-stand", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Countertop Bread Basket Stand", slug: "countertop-bread-basket-stand", image: "/product/Medical Store Wall Display Rack.webp", imageAlt: "Medical store wall display rack for arranging medicines and healthcare products." },
    ],
  },
  // ===================== Hardware, Paint & Tool Display Racks =====================
  {
    id: "hardware-store-display-rack",
    slug: "hardware-store-display-rack",
    title: "Hardware Store Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Hardware_Store Display_Rack.webp", imageAlt: "Hardware store display rack for organizing tools, fittings and hardware products.",
    gallery: ["/product/Hardware_Store Display_Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for hardware shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Hardware shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops hardware store display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for hardware shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, pegboard fittings or bins can be selected for hardware products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the hardware store display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Hardware Store Display Rack | Arya Insulation",
      description: "Explore the hardware store display rack for organising hardware products in retail stores. Contact Arya Insulation for product details.",
      slug: "hardware-store-display-rack",
      primaryKeyword: "hardware store display rack",
      canonical: "/hardware-store-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Tool Display Pegboard Rack", slug: "tool-display-pegboard-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Fastener Bin Display Rack", slug: "fastener-bin-display-rack", image: "/product/Fastener Bin Display Rack.webp", imageAlt: "Fastener bin display rack for organizing screws, bolts and small hardware items." },
      { title: "Paint Can Display Rack", slug: "paint-can-display-rack", image: "/product/Paint Can Display Rack.webp", imageAlt: "Paint can display rack for organizing paint tins in a hardware store." },
      { title: "Electrical Items Display Rack", slug: "electrical-items-display-rack", image: "/product/Electrical Items Display Rack.webp", imageAlt: "Electrical items display rack for organizing electrical supplies in a hardware store." },
    ],
  },
  {
    id: "tool-display-pegboard-rack",
    slug: "tool-display-pegboard-rack",
    title: "Tool Display Pegboard Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products.",
    gallery: ["/product/Wooden Finish Supermarket Rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for tool & hardware stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Perforated Panel may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Tool & hardware stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops tool display pegboard rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Perforated Panel are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for tool & hardware stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, pegboard fittings or bins can be selected for hardware products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the tool display pegboard rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Tool Display Pegboard Rack | Arya Insulation",
      description: "Explore the tool display pegboard rack for organising tools on pegboard displays. Contact Arya Insulation for product details.",
      slug: "tool-display-pegboard-rack",
      primaryKeyword: "tool display pegboard rack",
      canonical: "/tool-display-pegboard-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Fastener Bin Display Rack", slug: "fastener-bin-display-rack", image: "/product/Fastener Bin Display Rack.webp", imageAlt: "Fastener bin display rack for organizing screws, bolts and small hardware items." },
      { title: "Paint Can Display Rack", slug: "paint-can-display-rack", image: "/product/Paint Can Display Rack.webp", imageAlt: "Paint can display rack for organizing paint tins in a hardware store." },
      { title: "Electrical Items Display Rack", slug: "electrical-items-display-rack", image: "/product/Electrical Items Display Rack.webp", imageAlt: "Electrical items display rack for organizing electrical supplies in a hardware store." },
      { title: "Pipe & Fittings Display Rack", slug: "pipe-and-fittings-display-rack", image: "/product/pipe-and-fittings-display-rack_.webp", imageAlt: "Pipe and fittings display rack for organizing plumbing supplies in a hardware store." },
    ],
  },
  {
    id: "fastener-bin-display-rack",
    slug: "fastener-bin-display-rack",
    title: "Fastener Bin Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Fastener Bin Display Rack.webp", imageAlt: "Fastener bin display rack for organizing screws, bolts and small hardware items.",
    gallery: ["/product/Fastener Bin Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for nut-bolt & screw stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS + Plastic Bins may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Nut-bolt & screw stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops fastener bin display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS + Plastic Bins are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for nut-bolt & screw stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, pegboard fittings or bins can be selected for hardware products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the fastener bin display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Fastener Bin Display Rack | Arya Insulation",
      description: "Explore the fastener bin display rack for sorting fasteners and small hardware items. Contact Arya Insulation for product details.",
      slug: "fastener-bin-display-rack",
      primaryKeyword: "fastener bin display rack",
      canonical: "/fastener-bin-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Paint Can Display Rack", slug: "paint-can-display-rack", image: "/product/Paint Can Display Rack.webp", imageAlt: "Paint can display rack for organizing paint tins in a hardware store." },
      { title: "Electrical Items Display Rack", slug: "electrical-items-display-rack", image: "/product/Electrical Items Display Rack.webp", imageAlt: "Electrical items display rack for organizing electrical supplies in a hardware store." },
      { title: "Pipe & Fittings Display Rack", slug: "pipe-and-fittings-display-rack", image: "/product/pipe-and-fittings-display-rack_.webp", imageAlt: "Pipe and fittings display rack for organizing plumbing supplies in a hardware store." },
      { title: "Sanitaryware Display Rack", slug: "sanitaryware-display-rack", image: "/product/Sanitaryware Display Rack.webp", imageAlt: "Sanitaryware display rack for showcasing bathroom fixtures and sanitary products." },
    ],
  },
  {
    id: "paint-can-display-rack",
    slug: "paint-can-display-rack",
    title: "Paint Can Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Paint Can Display Rack.webp", imageAlt: "Paint can display rack for organizing paint tins in a hardware store.",
    gallery: ["/product/Paint Can Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for paint & colour shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Paint & colour shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops paint can display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for paint & colour shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, pegboard fittings or bins can be selected for hardware products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the paint can display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Paint Can Display Rack | Arya Insulation",
      description: "Explore the paint can display rack for displaying paint cans in hardware shops. Contact Arya Insulation for product details.",
      slug: "paint-can-display-rack",
      primaryKeyword: "paint can display rack",
      canonical: "/paint-can-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Electrical Items Display Rack", slug: "electrical-items-display-rack", image: "/product/Electrical Items Display Rack.webp", imageAlt: "Electrical items display rack for organizing electrical supplies in a hardware store." },
      { title: "Pipe & Fittings Display Rack", slug: "pipe-and-fittings-display-rack", image: "/product/pipe-and-fittings-display-rack_.webp", imageAlt: "Pipe and fittings display rack for organizing plumbing supplies in a hardware store." },
      { title: "Sanitaryware Display Rack", slug: "sanitaryware-display-rack", image: "/product/Sanitaryware Display Rack.webp", imageAlt: "Sanitaryware display rack for showcasing bathroom fixtures and sanitary products." },
      { title: "Bathroom Fittings Display Panel", slug: "bathroom-fittings-display-panel", image: "/product/Bathroom_Fittings_Display_Panel.webp", imageAlt: "Bathroom fittings display panel for showcasing taps, handles and other bathroom fixtures." },
    ],
  },
  {
    id: "electrical-items-display-rack",
    slug: "electrical-items-display-rack",
    title: "Electrical Items Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Electrical Items Display Rack.webp", imageAlt: "Electrical items display rack for organizing electrical supplies in a hardware store.",
    gallery: ["/product/Electrical Items Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for electrical shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Perforated Panel may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Electrical shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops electrical items display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Perforated Panel are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for electrical shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the electrical items display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Electrical Items Display Rack | Arya Insulation",
      description: "Explore the electrical items display rack for organising electrical supplies in retail stores. Contact Arya Insulation for product details.",
      slug: "electrical-items-display-rack",
      primaryKeyword: "electrical items display rack",
      canonical: "/electrical-items-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Pipe & Fittings Display Rack", slug: "pipe-and-fittings-display-rack", image: "/product/pipe-and-fittings-display-rack_.webp", imageAlt: "Pipe and fittings display rack for organizing plumbing supplies in a hardware store." },
      { title: "Sanitaryware Display Rack", slug: "sanitaryware-display-rack", image: "/product/Sanitaryware Display Rack_.webp", imageAlt: "Sanitaryware display rack for showcasing bathroom fixtures and sanitary products." },
      { title: "Bathroom Fittings Display Panel", slug: "bathroom-fittings-display-panel", image: "/product/Bathroom Fittings Display Panel_.webp", imageAlt: "Bathroom fittings display panel for showcasing taps, handles and other bathroom fixtures." },
      { title: "Tiles Display Rack", slug: "tiles-display-rack", image: "/product/Tiles Display Rack_.webp", imageAlt: "Tiles display rack for showcasing tile samples in a showroom." },
    ],
  },
  {
    id: "pipe-and-fittings-display-rack",
    slug: "pipe-and-fittings-display-rack",
    title: "Pipe & Fittings Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/pipe-and-fittings-display-rack_.webp", imageAlt: "Pipe and fittings display rack for organizing plumbing supplies in a hardware store.",
    gallery: ["/product/pipe-and-fittings-display-rack_.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for plumbing & sanitary stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Heavy Duty may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Plumbing & sanitary stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops pipe & fittings display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Heavy Duty are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for plumbing & sanitary stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the pipe & fittings display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Pipe & Fittings Display Rack | Arya Insulation",
      description: "Explore the pipe & fittings display rack for organising pipes and fittings in hardware stores. Contact Arya Insulation for product details.",
      slug: "pipe-and-fittings-display-rack",
      primaryKeyword: "pipe & fittings display rack",
      canonical: "/pipe-and-fittings-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Sanitaryware Display Rack", slug: "sanitaryware-display-rack", image: "/product/Sanitaryware Display Rack.webp", imageAlt: "Sanitaryware display rack for showcasing bathroom fixtures and sanitary products." },
      { title: "Bathroom Fittings Display Panel", slug: "bathroom-fittings-display-panel", image: "/product/Bathroom_Fittings_Display_Panel.webp", imageAlt: "Bathroom fittings display panel for showcasing taps, handles and other bathroom fixtures." },
      { title: "Tiles Display Rack", slug: "tiles-display-rack", image: "/product/Tiles Display Rack.webp", imageAlt: "Tiles display rack for showcasing tile samples in a showroom." },
      { title: "Plywood & Laminate Display Rack", slug: "plywood-and-laminate-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
    ],
  },
  {
    id: "sanitaryware-display-rack",
    slug: "sanitaryware-display-rack",
    title: "Sanitaryware Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Sanitaryware Display Rack.webp", imageAlt: "Sanitaryware display rack for showcasing bathroom fixtures and sanitary products.",
    gallery: ["/images/products/sanitaryware-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for sanitaryware showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Sanitaryware showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops sanitaryware display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for sanitaryware showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the sanitaryware display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Sanitaryware Display Rack | Arya Insulation",
      description: "Explore the sanitaryware display rack for displaying sanitaryware in bathroom and tile showrooms. Contact Arya Insulation for product details.",
      slug: "sanitaryware-display-rack",
      primaryKeyword: "sanitaryware display rack",
      canonical: "/sanitaryware-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Bathroom Fittings Display Panel", slug: "bathroom-fittings-display-panel", image: "/product/Bathroom_Fittings_Display_Panel.webp", imageAlt: "Bathroom fittings display panel for showcasing taps, handles and other bathroom fixtures." },
      { title: "Tiles Display Rack", slug: "tiles-display-rack", image: "/product/Tiles Display Rack.webp", imageAlt: "Tiles display rack for showcasing tile samples in a showroom." },
      { title: "Plywood & Laminate Display Rack", slug: "plywood-and-laminate-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Door Handle & Lock Display Board", slug: "door-handle-and-lock-display-board", image: "/product/door-handle-and-lock-display-board.webp", imageAlt: "Door handle and lock display board for showcasing door hardware samples." },
    ],
  },
  {
    id: "bathroom-fittings-display-panel",
    slug: "bathroom-fittings-display-panel",
    title: "Bathroom Fittings Display Panel",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Bathroom_Fittings_Display_Panel.webp", imageAlt: "Bathroom fittings display panel for showcasing taps, handles and other bathroom fixtures.",
    gallery: ["/product/Bathroom_Fittings_Display_Panel.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for bath fittings showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / MDF / Tile Panel may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bath fittings showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops bathroom fittings display panel for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF / Tile Panel are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bath fittings showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the bathroom fittings display panel. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Bathroom Fittings Display Panel | Arya Insulation",
      description: "Explore the bathroom fittings display panel for displaying bathroom fittings in showrooms. Contact Arya Insulation for product details.",
      slug: "bathroom-fittings-display-panel",
      primaryKeyword: "bathroom fittings display panel",
      canonical: "/bathroom-fittings-display-panel",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Tiles Display Rack", slug: "tiles-display-rack", image: "/product/Tiles Display Rack.webp", imageAlt: "Tiles display rack for showcasing tile samples in a showroom." },
      { title: "Plywood & Laminate Display Rack", slug: "plywood-and-laminate-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Door Handle & Lock Display Board", slug: "door-handle-and-lock-display-board", image: "/product/door-handle-and-lock-display-board.webp", imageAlt: "Door handle and lock display board for showcasing door hardware samples." },
      { title: "Automobile Spare Parts Display Rack", slug: "automobile-spare-parts-display-rack", image: "/product/Automobile Spare Parts Display Rack.webp", imageAlt: "Automobile spare parts display rack for organizing vehicle components in a parts store." },
    ],
  },
  {
    id: "tiles-display-rack",
    slug: "tiles-display-rack",
    title: "Tiles Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Tiles Display Rack.webp", imageAlt: "Tiles display rack for showcasing tile samples in a showroom.",
    gallery: ["/product/Tiles Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for tiles & ceramic showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Tiles & ceramic showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops tiles display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for tiles & ceramic showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the tiles display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Tiles Display Rack | Arya Insulation",
      description: "Explore the tiles display rack for displaying tile samples in showrooms. Contact Arya Insulation for product details.",
      slug: "tiles-display-rack",
      primaryKeyword: "tiles display rack",
      canonical: "/tiles-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Plywood & Laminate Display Rack", slug: "plywood-and-laminate-display-rack", image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items." },
      { title: "Door Handle & Lock Display Board", slug: "door-handle-and-lock-display-board", image: "/product/door-handle-and-lock-display-board.webp", imageAlt: "Door handle and lock display board for showcasing door hardware samples." },
      { title: "Automobile Spare Parts Display Rack", slug: "automobile-spare-parts-display-rack", image: "/product/Automobile Spare Parts Display Rack.webp", imageAlt: "Automobile spare parts display rack for organizing vehicle components in a parts store." },
      { title: "Lubricant Oil Display Rack", slug: "lubricant-oil-display-rack", image: "/product/Lubricant Oil Display Rack.webp", imageAlt: "Lubricant oil display rack for presenting engine oils and automotive lubricants." },
    ],
  },
  {
    id: "plywood-and-laminate-display-rack",
    slug: "plywood-and-laminate-display-rack",
    title: "Plywood & Laminate Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Rice-Pulses-Bin-Display-Rack.webp", imageAlt: "Rice and pulses bin display rack for presenting bulk grocery items.",
    gallery: ["/product/Rice-Pulses-Bin-Display-Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for plywood & laminate stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Plywood & laminate stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops plywood & laminate display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for plywood & laminate stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the plywood & laminate display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Plywood & Laminate Display Rack | Arya Insulation",
      description: "Explore the plywood & laminate display rack for presenting plywood and laminate samples. Contact Arya Insulation for product details.",
      slug: "plywood-and-laminate-display-rack",
      primaryKeyword: "plywood & laminate display rack",
      canonical: "/plywood-and-laminate-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Door Handle & Lock Display Board", slug: "door-handle-and-lock-display-board", image: "/product/door-handle-and-lock-display-board.webp", imageAlt: "Door handle and lock display board for showcasing door hardware samples." },
      { title: "Automobile Spare Parts Display Rack", slug: "automobile-spare-parts-display-rack", image: "/product/Automobile Spare Parts Display Rack.webp", imageAlt: "Automobile spare parts display rack for organizing vehicle components in a parts store." },
      { title: "Lubricant Oil Display Rack", slug: "lubricant-oil-display-rack", image: "/product/Lubricant Oil Display Rack.webp", imageAlt: "Lubricant oil display rack for presenting engine oils and automotive lubricants." },
      { title: "Tyre Display Rack", slug: "tyre-display-rack", image: "/product/Tyre Display Rack.webp", imageAlt: "Tyre display rack for showcasing vehicle tyres in an automobile showroom." },
    ],
  },
  {
    id: "door-handle-and-lock-display-board",
    slug: "door-handle-and-lock-display-board",
    title: "Door Handle & Lock Display Board",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/door-handle-and-lock-display-board.webp", imageAlt: "Door handle and lock display board for showcasing door hardware samples.",
    gallery: ["/product/door-handle-and-lock-display-board.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for hardware & architectural stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MDF / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Hardware & architectural stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops door handle & lock display board for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for hardware & architectural stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the door handle & lock display board. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Door Handle & Lock Display Board | Arya Insulation",
      description: "Explore the door handle & lock display board for presenting door hardware and lock ranges. Contact Arya Insulation for product details.",
      slug: "door-handle-and-lock-display-board",
      primaryKeyword: "door handle & lock display board",
      canonical: "/door-handle-and-lock-display-board",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Automobile Spare Parts Display Rack", slug: "automobile-spare-parts-display-rack", image: "/product/Automobile Spare Parts Display Rack.webp", imageAlt: "Automobile spare parts display rack for organizing vehicle components in a parts store." },
      { title: "Lubricant Oil Display Rack", slug: "lubricant-oil-display-rack", image: "/product/Lubricant Oil Display Rack.webp", imageAlt: "Lubricant oil display rack for presenting engine oils and automotive lubricants." },
      { title: "Tyre Display Rack", slug: "tyre-display-rack", image: "/product/Tyre Display Rack.webp", imageAlt: "Tyre display rack for showcasing vehicle tyres in an automobile showroom." },
      { title: "Hardware Store Display Rack", slug: "hardware-store-display-rack", image: "/product/Hardware_Store Display_Rack.webp", imageAlt: "Hardware store display rack for organizing tools, fittings and hardware products." },
    ],
  },
  {
    id: "automobile-spare-parts-display-rack",
    slug: "automobile-spare-parts-display-rack",
    title: "Automobile Spare Parts Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Automobile Spare Parts Display Rack.webp", imageAlt: "Automobile spare parts display rack for organizing vehicle components in a parts store.",
    gallery: ["/product/Automobile Spare Parts Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for auto parts shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Auto parts shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops automobile spare parts display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for auto parts shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, holders or hooks can be configured for electronic accessories",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the automobile spare parts display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Automobile Spare Parts Display Rack | Arya Insulation",
      description: "Explore the automobile spare parts display rack for organising automotive spare parts. Contact Arya Insulation for product details.",
      slug: "automobile-spare-parts-display-rack",
      primaryKeyword: "automobile spare parts display rack",
      canonical: "/automobile-spare-parts-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Lubricant Oil Display Rack", slug: "lubricant-oil-display-rack", image: "/product/Lubricant Oil Display Rack.webp", imageAlt: "Lubricant oil display rack for presenting engine oils and automotive lubricants." },
      { title: "Tyre Display Rack", slug: "tyre-display-rack", image: "/product/Tyre Display Rack.webp", imageAlt: "Tyre display rack for showcasing vehicle tyres in an automobile showroom." },
      { title: "Hardware Store Display Rack", slug: "hardware-store-display-rack", image: "/product/Hardware_Store Display_Rack.webp", imageAlt: "Hardware store display rack for organizing tools, fittings and hardware products." },
      { title: "Tool Display Pegboard Rack", slug: "tool-display-pegboard-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
    ],
  },
  {
    id: "lubricant-oil-display-rack",
    slug: "lubricant-oil-display-rack",
    title: "Lubricant Oil Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Lubricant Oil Display Rack.webp", imageAlt: "Lubricant oil display rack for presenting engine oils and automotive lubricants.",
    gallery: ["/images/products/lubricant-oil-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for auto & lubricant shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Auto & lubricant shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops lubricant oil display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for auto & lubricant shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the lubricant oil display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Lubricant Oil Display Rack | Arya Insulation",
      description: "Explore the lubricant oil display rack for presenting lubricant products in automotive stores. Contact Arya Insulation for product details.",
      slug: "lubricant-oil-display-rack",
      primaryKeyword: "lubricant oil display rack",
      canonical: "/lubricant-oil-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Tyre Display Rack", slug: "tyre-display-rack", image: "/product/Tyre Display Rack.webp", imageAlt: "Tyre display rack for showcasing vehicle tyres in an automobile showroom." },
      { title: "Hardware Store Display Rack", slug: "hardware-store-display-rack", image: "/product/Hardware_Store Display_Rack.webp", imageAlt: "Hardware store display rack for organizing tools, fittings and hardware products." },
      { title: "Tool Display Pegboard Rack", slug: "tool-display-pegboard-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Fastener Bin Display Rack", slug: "fastener-bin-display-rack", image: "/product/Fastener Bin Display Rack.webp", imageAlt: "Fastener bin display rack for organizing screws, bolts and small hardware items." },
    ],
  },
  {
    id: "tyre-display-rack",
    slug: "tyre-display-rack",
    title: "Tyre Display Rack",
    category: "Hardware, Paint & Tool Display Racks",
    eyebrow: "HARDWARE, PAINT & TOOL DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Tyre Display Rack.webp", imageAlt: "Tyre display rack for showcasing vehicle tyres in an automobile showroom.",
    gallery: ["/product/Tyre Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for tyre shops & service centres. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Heavy Duty may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Tyre shops & service centres",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops tyre display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Heavy Duty are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for tyre shops & service centres. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Shelves, pegboard fittings or bins can be selected for hardware products",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the tyre display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Tyre Display Rack in New Delhi | Arya Insulation",
      description: "Explore the tyre display rack for displaying tyres in automotive shops. Contact Arya Insulation for product details.",
      slug: "tyre-display-rack",
      primaryKeyword: "tyre display rack",
      canonical: "/tyre-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Hardware Store Display Rack", slug: "hardware-store-display-rack", image: "/product/Hardware_Store Display_Rack.webp", imageAlt: "Hardware store display rack for organizing tools, fittings and hardware products." },
      { title: "Tool Display Pegboard Rack", slug: "tool-display-pegboard-rack", image: "/product/Wooden Finish Supermarket Rack.webp", imageAlt: "Wooden finish supermarket rack for displaying grocery and retail products." },
      { title: "Fastener Bin Display Rack", slug: "fastener-bin-display-rack", image: "/product/Fastener Bin Display Rack.webp", imageAlt: "Fastener bin display rack for organizing screws, bolts and small hardware items." },
      { title: "Paint Can Display Rack", slug: "paint-can-display-rack", image: "/product/Paint Can Display Rack.webp", imageAlt: "Paint can display rack for organizing paint tins in a hardware store." },
    ],
  },
  // ===================== Stationery, Book & Toy Display Racks =====================
  {
    id: "stationery-display-rack",
    slug: "stationery-display-rack",
    title: "Stationery Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies.",
    gallery: ["/product/Stationery Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for stationery shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Stationery shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops stationery display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for stationery shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the stationery display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Stationery Display Rack in New Delhi | Arya Insulation",
      description: "Explore the stationery display rack for organising stationery products in retail shops. Contact Arya Insulation for product details.",
      slug: "stationery-display-rack",
      primaryKeyword: "stationery display rack",
      canonical: "/stationery-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Pen Display Stand", slug: "pen-display-stand", image: "/product/Pen Display Stand.webp", imageAlt: "Pen display stand for presenting pens and writing instruments." },
      { title: "Notebook Display Rack", slug: "notebook-display-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
      { title: "Art & Craft Supplies Display Rack", slug: "art-and-craft-supplies-display-rack", image: "/product/art-and-craft-supplies-display-rack.webp", imageAlt: "Art and craft supplies display rack for organizing creative materials." },
      { title: "School Bag Display Rack", slug: "school-bag-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
    ],
  },
  {
    id: "pen-display-stand",
    slug: "pen-display-stand",
    title: "Pen Display Stand",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Pen Display Stand.webp", imageAlt: "Pen display stand for presenting pens and writing instruments.",
    gallery: ["/product/Pen Display Stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for stationery counters. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Stationery counters",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops pen display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for stationery counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the pen display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Pen Display Stand in New Delhi | Arya Insulation",
      description: "Explore the pen display stand for presenting pens in stationery shops. Contact Arya Insulation for product details.",
      slug: "pen-display-stand",
      primaryKeyword: "pen display stand",
      canonical: "/pen-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Notebook Display Rack", slug: "notebook-display-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
      { title: "Art & Craft Supplies Display Rack", slug: "art-and-craft-supplies-display-rack", image: "/product/art-and-craft-supplies-display-rack.webp", imageAlt: "Art and craft supplies display rack for organizing creative materials." },
      { title: "School Bag Display Rack", slug: "school-bag-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Book Display Rack", slug: "book-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
    ],
  },
  {
    id: "notebook-display-rack",
    slug: "notebook-display-rack",
    title: "Notebook Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves.",
    gallery: ["/product/Library Book Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for stationery & book shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Stationery & book shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops notebook display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for stationery & book shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the notebook display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Notebook Display Rack | Arya Insulation",
      description: "Explore the notebook display rack for displaying notebooks in stationery shops. Contact Arya Insulation for product details.",
      slug: "notebook-display-rack",
      primaryKeyword: "notebook display rack",
      canonical: "/notebook-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Art & Craft Supplies Display Rack", slug: "art-and-craft-supplies-display-rack", image: "/product/art-and-craft-supplies-display-rack.webp", imageAlt: "Art and craft supplies display rack for organizing creative materials." },
      { title: "School Bag Display Rack", slug: "school-bag-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Book Display Rack", slug: "book-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Book Display Stand", slug: "book-display-stand", image: "/product/book-display-stand.webp" },
    ],
  },
  {
    id: "art-and-craft-supplies-display-rack",
    slug: "art-and-craft-supplies-display-rack",
    title: "Art & Craft Supplies Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/art-and-craft-supplies-display-rack.webp", imageAlt: "Art and craft supplies display rack for organizing creative materials.",
    gallery: ["/product/art-and-craft-supplies-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for stationery & hobby stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Pegboard may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Stationery & hobby stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops art & craft supplies display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Pegboard are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for stationery & hobby stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the art & craft supplies display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Art & Craft Supplies Display Rack | Arya Insulation",
      description: "Explore the art & craft supplies display rack for organising art and craft materials in retail stores. Contact Arya Insulation for product details.",
      slug: "art-and-craft-supplies-display-rack",
      primaryKeyword: "art & craft supplies display rack",
      canonical: "/art-and-craft-supplies-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "School Bag Display Rack", slug: "school-bag-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Book Display Rack", slug: "book-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Book Display Stand", slug: "book-display-stand", image: "/product/Book Display Stand.webp" },
      { title: "Library Book Rack", slug: "library-book-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
    ],
  },
  {
    id: "school-bag-display-rack",
    slug: "school-bag-display-rack",
    title: "School Bag Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store.",
    gallery: ["/images/products/school-bag-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bag & stationery shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Slatwall may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bag & stationery shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops school bag display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Slatwall are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bag & stationery shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the school bag display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "School Bag Display Rack | Arya Insulation",
      description: "Explore the school bag display rack for displaying school bags in retail shops. Contact Arya Insulation for product details.",
      slug: "school-bag-display-rack",
      primaryKeyword: "school bag display rack",
      canonical: "/school-bag-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Book Display Rack", slug: "book-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Book Display Stand", slug: "book-display-stand", image: "/product/book-display-stand.webp" },
      { title: "Library Book Rack", slug: "library-book-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
      { title: "Magazine & Newspaper Display Stand", slug: "magazine-and-newspaper-display-stand", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
    ],
  },
  {
    id: "book-display-rack",
    slug: "book-display-rack",
    title: "Book Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies.",
    gallery: ["/product/Stationery Display Rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for bookstores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Wood / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Bookstores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops book display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for bookstores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the book display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Book Display Rack in Delhi | Arya Insulation",
      description: "Explore the book display rack for displaying books in bookstores and retail spaces. Contact Arya Insulation for product details.",
      slug: "book-display-rack",
      primaryKeyword: "book display rack",
      canonical: "/book-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Book Display Stand", slug: "book-display-stand", image: "/product/book-display-stand.webp" },
      { title: "Library Book Rack", slug: "library-book-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
      { title: "Magazine & Newspaper Display Stand", slug: "magazine-and-newspaper-display-stand", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
      { title: "Gift Items Display Rack", slug: "gift-items-display-rack", image: "/product/Cosmetic%20Display%20Stand%20(1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
    ],
  },

  {
    id: "library-book-rack",
    slug: "library-book-rack",
    title: "Library Book Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves.",
    gallery: ["/images/products/library-book-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for libraries & schools. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Libraries & schools",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops library book rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for libraries & schools. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the library book rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Library Book Rack in New Delhi | Arya Insulation",
      description: "Explore the library book rack for organising books in libraries and reading spaces. Contact Arya Insulation for product details.",
      slug: "library-book-rack",
      primaryKeyword: "library book rack",
      canonical: "/library-book-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Magazine & Newspaper Display Stand", slug: "magazine-and-newspaper-display-stand", image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products." },
      { title: "Gift Items Display Rack", slug: "gift-items-display-rack", image: "/product/Cosmetic%20Display%20Stand%20(1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Toy Display Rack", slug: "toy-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Stationery Display Rack", slug: "stationery-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
    ],
  },
  {
    id: "magazine-and-newspaper-display-stand",
    slug: "magazine-and-newspaper-display-stand",
    title: "Magazine & Newspaper Display Stand",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Heavy Duty Supermarket Storage Rack.webp", imageAlt: "Heavy duty supermarket storage rack for storing stock and bulk retail products.",
    gallery: ["/images/products/magazine-and-newspaper-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for newsstands & waiting areas. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS Wire / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Newsstands & waiting areas",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops magazine & newspaper display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for newsstands & waiting areas. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the magazine & newspaper display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Magazine & Newspaper Display Stand | Arya Insulation",
      description: "Explore the magazine & newspaper display stand for magazine and newspaper presentation. Contact Arya Insulation for product details.",
      slug: "magazine-and-newspaper-display-stand",
      primaryKeyword: "magazine & newspaper display stand",
      canonical: "/magazine-and-newspaper-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Gift Items Display Rack", slug: "gift-items-display-rack", image: "/product/Cosmetic%20Display%20Stand%20(1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products." },
      { title: "Toy Display Rack", slug: "toy-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Stationery Display Rack", slug: "stationery-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Pen Display Stand", slug: "pen-display-stand", image: "/product/Pen Display Stand.webp", imageAlt: "Pen display stand for presenting pens and writing instruments." },
    ],
  },
  {
    id: "gift-items-display-rack",
    slug: "gift-items-display-rack",
    title: "Gift Items Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Cosmetic%20Display%20Stand%20(1).webp", imageAlt: "Cosmetic display stand for showcasing makeup and beauty products.",
    gallery: ["/images/products/gift-items-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for gift shops. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF / Glass may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Gift shops",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops gift items display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF / Glass are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for gift shops. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the gift items display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Gift Items Display Rack | Arya Insulation",
      description: "Explore the gift items display rack for displaying gift products in retail stores. Contact Arya Insulation for product details.",
      slug: "gift-items-display-rack",
      primaryKeyword: "gift items display rack",
      canonical: "/gift-items-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Toy Display Rack", slug: "toy-display-rack", image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store." },
      { title: "Stationery Display Rack", slug: "stationery-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Pen Display Stand", slug: "pen-display-stand", image: "/product/Pen Display Stand.webp", imageAlt: "Pen display stand for presenting pens and writing instruments." },
      { title: "Notebook Display Rack", slug: "notebook-display-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
    ],
  },
  {
    id: "toy-display-rack",
    slug: "toy-display-rack",
    title: "Toy Display Rack",
    category: "Stationery, Book & Toy Display Racks",
    eyebrow: "STATIONERY, BOOK & TOY DISPLAY RACKS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Toy Display Rack.webp", imageAlt: "Toy display rack for organizing and showcasing toys in a retail store.",
    gallery: ["/images/products/toy-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for toy stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS / MDF may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Toy stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops toy display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / MDF are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for toy stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the toy display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Toy Display Rack | Arya Insulation",
      description: "Explore the toy display rack for displaying toys in retail stores. Contact Arya Insulation for product details.",
      slug: "toy-display-rack",
      primaryKeyword: "toy display rack",
      canonical: "/toy-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Stationery Display Rack", slug: "stationery-display-rack", image: "/product/Stationery Display Rack.webp", imageAlt: "Stationery display rack for organizing pens, notebooks and school supplies." },
      { title: "Pen Display Stand", slug: "pen-display-stand", image: "/product/Pen Display Stand.webp", imageAlt: "Pen display stand for presenting pens and writing instruments." },
      { title: "Notebook Display Rack", slug: "notebook-display-rack", image: "/product/Library Book Rack.webp", imageAlt: "Library book rack for organizing books on display shelves." },
      { title: "Art & Craft Supplies Display Rack", slug: "art-and-craft-supplies-display-rack", image: "/product/art-and-craft-supplies-display-rack.webp", imageAlt: "Art and craft supplies display rack for organizing creative materials." },
    ],
  },
  // ===================== Wall Mounted & Slatwall Display Systems =====================
  {
    id: "slatwall-display-panel",
    slug: "slatwall-display-panel",
    title: "Slatwall Display Panel",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Slatwall Display Panel.webp", imageAlt: "Slatwall display panel for mounting retail hooks, shelves and product accessories.",
    gallery: ["/images/products/slatwall-display-panel.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for any retail store wall. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MDF Slatwall may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Any retail store wall",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops slatwall display panel for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MDF Slatwall are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for any retail store wall. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the slatwall display panel. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Slatwall Display Panel | Arya Insulation",
      description: "Explore the slatwall display panel for flexible wall merchandising in retail stores. Contact Arya Insulation for product details.",
      slug: "slatwall-display-panel",
      primaryKeyword: "slatwall display panel",
      canonical: "/slatwall-display-panel",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Slatwall Hooks & Accessories", slug: "slatwall-hooks-and-accessories", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Perforated Pegboard Wall Panel", slug: "perforated-pegboard-wall-panel", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Grid Wall Display Panel", slug: "grid-wall-display-panel", image: "/product/Grid Wall Display Panel.webp", imageAlt: "Grid wall display panel for attaching hooks and displaying retail merchandise." },
      { title: "Wall Channel Shelving System", slug: "wall-channel-shelving-system", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
    ],
  },
  {
    id: "slatwall-hooks-and-accessories",
    slug: "slatwall-hooks-and-accessories",
    title: "Slatwall Hooks & Accessories",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories.",
    gallery: ["/images/products/slatwall-hooks-and-accessories.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for slatwall panel add-ons. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Chrome / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated or chrome finish, as selected",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Slatwall panel add-ons",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops slatwall hooks & accessories for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Chrome / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for slatwall panel add-ons. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the slatwall hooks & accessories. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Slatwall Hooks & Accessories | Arya Insulation",
      description: "Explore the slatwall hooks & accessories for hanging merchandise on slatwall systems. Contact Arya Insulation for product details.",
      slug: "slatwall-hooks-and-accessories",
      primaryKeyword: "slatwall hooks & accessories",
      canonical: "/slatwall-hooks-and-accessories",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Perforated Pegboard Wall Panel", slug: "perforated-pegboard-wall-panel", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Grid Wall Display Panel", slug: "grid-wall-display-panel", image: "/product/Grid Wall Display Panel.webp", imageAlt: "Grid wall display panel for attaching hooks and displaying retail merchandise." },
      { title: "Wall Channel Shelving System", slug: "wall-channel-shelving-system", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Gondola Wall Shelving Unit", slug: "gondola-wall-shelving-unit", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
    ],
  },
  {
    id: "perforated-pegboard-wall-panel",
    slug: "perforated-pegboard-wall-panel",
    title: "Perforated Pegboard Wall Panel",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories.",
    gallery: ["/images/products/perforated-pegboard-wall-panel.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for hardware & accessory stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Perforated Sheet may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Hardware & accessory stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops perforated pegboard wall panel for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Perforated Sheet are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for hardware & accessory stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the perforated pegboard wall panel. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Perforated Pegboard Wall Panel | Arya Insulation",
      description: "Explore the perforated pegboard wall panel for hanging tools and merchandise on pegboard panels. Contact Arya Insulation for product details.",
      slug: "perforated-pegboard-wall-panel",
      primaryKeyword: "perforated pegboard wall panel",
      canonical: "/perforated-pegboard-wall-panel",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Grid Wall Display Panel", slug: "grid-wall-display-panel", image: "/product/Grid Wall Display Panel.webp", imageAlt: "Grid wall display panel for attaching hooks and displaying retail merchandise." },
      { title: "Wall Channel Shelving System", slug: "wall-channel-shelving-system", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Gondola Wall Shelving Unit", slug: "gondola-wall-shelving-unit", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Wall Mounted Bracket Shelf Rack", slug: "wall-mounted-bracket-shelf-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
    ],
  },
  {
    id: "grid-wall-display-panel",
    slug: "grid-wall-display-panel",
    title: "Grid Wall Display Panel",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Grid Wall Display Panel.webp", imageAlt: "Grid wall display panel for attaching hooks and displaying retail merchandise.",
    gallery: ["/images/products/grid-wall-display-panel.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for accessory & gift stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Wire Mesh may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Accessory & gift stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops grid wall display panel for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Mesh are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for accessory & gift stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the grid wall display panel. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Grid Wall Display Panel | Arya Insulation",
      description: "Explore the grid wall display panel for displaying merchandise on grid wall systems. Contact Arya Insulation for product details.",
      slug: "grid-wall-display-panel",
      primaryKeyword: "grid wall display panel",
      canonical: "/grid-wall-display-panel",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Channel Shelving System", slug: "wall-channel-shelving-system", image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Gondola Wall Shelving Unit", slug: "gondola-wall-shelving-unit", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Wall Mounted Bracket Shelf Rack", slug: "wall-mounted-bracket-shelf-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Shelf Wall Display Rack", slug: "shelf-wall-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
    ],
  },
  {
    id: "wall-channel-shelving-system",
    slug: "wall-channel-shelving-system",
    title: "Wall Channel Shelving System",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perfume Display Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store.",
    gallery: ["/images/products/wall-channel-shelving-system.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for showrooms & retail walls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / Aluminium may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Showrooms & retail walls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall channel shelving system for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Aluminium are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for showrooms & retail walls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall channel shelving system. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Channel Shelving System | Arya Insulation",
      description: "Explore the wall channel shelving system for organising merchandise on retail walls. Contact Arya Insulation for product details.",
      slug: "wall-channel-shelving-system",
      primaryKeyword: "wall channel shelving system",
      canonical: "/wall-channel-shelving-system",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Gondola Wall Shelving Unit", slug: "gondola-wall-shelving-unit", image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture." },
      { title: "Wall Mounted Bracket Shelf Rack", slug: "wall-mounted-bracket-shelf-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Shelf Wall Display Rack", slug: "shelf-wall-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Wall Mounted Wooden Display Rack", slug: "wall-mounted-wooden-display-rack", image: "/product/Perfume%20Display%20Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
    ],
  },
  {
    id: "gondola-wall-shelving-unit",
    slug: "gondola-wall-shelving-unit",
    title: "Gondola Wall Shelving Unit",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Bright White Gondola Shelf Studio Shot.webp", imageAlt: "Bright white gondola shelf shown as a retail display fixture.",
    gallery: ["/images/products/gondola-wall-shelving-unit.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for supermarket & retail walls. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Supermarket & retail walls",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops gondola wall shelving unit for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for supermarket & retail walls. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the gondola wall shelving unit. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Gondola Wall Shelving Unit | Arya Insulation",
      description: "Explore the gondola wall shelving unit for organising products along supermarket walls. Contact Arya Insulation for product details.",
      slug: "gondola-wall-shelving-unit",
      primaryKeyword: "gondola wall shelving unit",
      canonical: "/gondola-wall-shelving-unit",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Bracket Shelf Rack", slug: "wall-mounted-bracket-shelf-rack", image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall." },
      { title: "Shelf Wall Display Rack", slug: "shelf-wall-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Wall Mounted Wooden Display Rack", slug: "wall-mounted-wooden-display-rack", image: "/product/Perfume%20Display%20Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Aluminium Profile Wall Display System", slug: "aluminium-profile-wall-display-system", image: "/product/Aluminium Profile Wall Display System.webp" },
    ],
  },
  {
    id: "wall-mounted-bracket-shelf-rack",
    slug: "wall-mounted-bracket-shelf-rack",
    title: "Wall Mounted Bracket Shelf Rack",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Shoe Display Rack.webp", imageAlt: "Wall mounted shoe display rack for presenting footwear along a store wall.",
    gallery: ["/images/products/wall-mounted-bracket-shelf-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for shops & offices. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS + Wood/Glass Shelves may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Shops & offices",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted bracket shelf rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS + Wood/Glass Shelves are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for shops & offices. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted bracket shelf rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Bracket Shelf Rack | Arya Insulation",
      description: "Explore the wall mounted bracket shelf rack for adding wall-side shelving to retail spaces. Contact Arya Insulation for product details.",
      slug: "wall-mounted-bracket-shelf-rack",
      primaryKeyword: "wall mounted bracket shelf rack",
      canonical: "/wall-mounted-bracket-shelf-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Shelf Wall Display Rack", slug: "shelf-wall-display-rack", image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall." },
      { title: "Wall Mounted Wooden Display Rack", slug: "wall-mounted-wooden-display-rack", image: "/product/Perfume%20Display%20Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Aluminium Profile Wall Display System", slug: "aluminium-profile-wall-display-system", image: "/product/Aluminium Profile Wall Display System.webp.webp" },
      { title: "Wall Display Rack", slug: "wall-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
    ],
  },
  {
    id: "shelf-wall-display-rack",
    slug: "shelf-wall-display-rack",
    title: "Shelf Wall Display Rack",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Wall Mounted Garment Display Rack.webp", imageAlt: "Wall mounted garment display rack for hanging clothes along a store wall.",
    gallery: ["/images/products/shelf-wall-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for premium showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; Toughened Glass + SS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Premium showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops shelf wall display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Toughened Glass + SS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for premium showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the shelf wall display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Shelf Wall Display Rack | Arya Insulation",
      description: "Explore the shelf wall display rack for organising retail merchandise along store walls. Contact Arya Insulation for product details.",
      slug: "shelf-wall-display-rack",
      primaryKeyword: "shelf wall display rack",
      canonical: "/shelf-wall-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Mounted Wooden Display Rack", slug: "wall-mounted-wooden-display-rack", image: "/product/Perfume%20Display%20Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store." },
      { title: "Aluminium Profile Wall Display System", slug: "aluminium-profile-wall-display-system", image: "/product/Aluminium Profile Wall Display System.webp.webp" },
      { title: "Wall Display Rack", slug: "wall-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Corner Wall Display Rack", slug: "corner-wall-display-rack", image: "/product/Black and Yellow Retail Shelving Display.webp", imageAlt: "Black and yellow retail shelving display for organizing store merchandise." },
    ],
  },
  {
    id: "wall-mounted-wooden-display-rack",
    slug: "wall-mounted-wooden-display-rack",
    title: "Wall Mounted Wooden Display Rack",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Perfume%20Display%20Rack.webp", imageAlt: "Perfume display rack for presenting fragrance bottles in a retail store.",
    gallery: ["/images/products/wall-mounted-wooden-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for boutiques & gift stores. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; Wood / Plywood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Boutiques & gift stores",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall mounted wooden display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Wood / Plywood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for boutiques & gift stores. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall mounted wooden display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Mounted Wooden Display Rack | Arya Insulation",
      description: "Explore the wall mounted wooden display rack for displaying products on wooden wall shelving. Contact Arya Insulation for product details.",
      slug: "wall-mounted-wooden-display-rack",
      primaryKeyword: "wall mounted wooden display rack",
      canonical: "/wall-mounted-wooden-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Aluminium Profile Wall Display System", slug: "aluminium-profile-wall-display-system", image: "/product/Aluminium Profile Wall Display System.webp.webp" },
      { title: "Wall Display Rack", slug: "wall-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Corner Wall Display Rack", slug: "corner-wall-display-rack", image: "/product/Black and Yellow Retail Shelving Display.webp", imageAlt: "Black and yellow retail shelving display for organizing store merchandise." },
      { title: "Slatwall Display Panel", slug: "slatwall-display-panel", image: "/product/Slatwall Display Panel.webp", imageAlt: "Slatwall display panel for mounting retail hooks, shelves and product accessories." },
    ],
  },
  {
    id: "aluminium-profile-wall-display-system",
    slug: "aluminium-profile-wall-display-system",
    title: "Aluminium Profile Wall Display System",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Surgical%20Items%20Display%20Rack.webp", imageAlt: "Surgical items display rack for organizing medical and surgical supplies.",
    gallery: ["/images/products/aluminium-profile-wall-display-system.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for modern showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; Aluminium may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Modern showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops aluminium profile wall display system for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Aluminium are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for modern showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the aluminium profile wall display system. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Aluminium Profile Wall Display System | Arya Insulation",
      description: "Explore the aluminium profile wall display system for organising merchandise on wall display systems. Contact Arya Insulation for product details.",
      slug: "aluminium-profile-wall-display-system",
      primaryKeyword: "aluminium profile wall display system",
      canonical: "/aluminium-profile-wall-display-system",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Wall Display Rack", slug: "wall-display-rack", image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages." },
      { title: "Corner Wall Display Rack", slug: "corner-wall-display-rack", image: "/product/Black and Yellow Retail Shelving Display.webp", imageAlt: "Black and yellow retail shelving display for organizing store merchandise." },
      { title: "Slatwall Display Panel", slug: "slatwall-display-panel", image: "/product/Slatwall Display Panel.webp", imageAlt: "Slatwall display panel for mounting retail hooks, shelves and product accessories." },
      { title: "Slatwall Hooks & Accessories", slug: "slatwall-hooks-and-accessories", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
    ],
  },
  {
    id: "wall-display-rack",
    slug: "wall-display-rack",
    title: "Wall Display Rack",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Skin Care Products Display Rack.webp", imageAlt: "Skin care products display rack for arranging skincare bottles, jars and packages.",
    gallery: ["/images/products/wall-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for branded showrooms. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; Aluminium / MDF + LED may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Branded showrooms",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops wall display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Aluminium / MDF + LED are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for branded showrooms. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the wall display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Wall Display Rack in Delhi | Arya Insulation",
      description: "Explore the wall display rack for making use of wall space in retail stores. Contact Arya Insulation for product details.",
      slug: "wall-display-rack",
      primaryKeyword: "wall display rack",
      canonical: "/wall-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Corner Wall Display Rack", slug: "corner-wall-display-rack", image: "/product/Black and Yellow Retail Shelving Display.webp", imageAlt: "Black and yellow retail shelving display for organizing store merchandise." },
      { title: "Slatwall Display Panel", slug: "slatwall-display-panel", image: "/product/Slatwall Display Panel.webp", imageAlt: "Slatwall display panel for mounting retail hooks, shelves and product accessories." },
      { title: "Slatwall Hooks & Accessories", slug: "slatwall-hooks-and-accessories", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Perforated Pegboard Wall Panel", slug: "perforated-pegboard-wall-panel", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
    ],
  },
  {
    id: "corner-wall-display-rack",
    slug: "corner-wall-display-rack",
    title: "Corner Wall Display Rack",
    category: "Wall Mounted & Slatwall Display Systems",
    eyebrow: "WALL MOUNTED & SLATWALL DISPLAY SYSTEMS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Black and Yellow Retail Shelving Display.webp", imageAlt: "Black and yellow retail shelving display for organizing store merchandise.",
    gallery: ["/images/products/corner-wall-display-rack.webp"],

    // Hero short description
    desc: "MS steel wall-mounted / panel display system by Arya Insulation Pvt Ltd, designed for shop corners. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Wall-mounted / panel display system",
      "Material": "MS steel primary structure; MS / Wood may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelf / rail / display-level count as per product configuration",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Shop corners",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops corner wall display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Wood are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for shop corners. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Uses available wall space for organized vertical merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the corner wall display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Corner Wall Display Rack | Arya Insulation",
      description: "Explore the corner wall display rack for using corner wall space for retail products. Contact Arya Insulation for product details.",
      slug: "corner-wall-display-rack",
      primaryKeyword: "corner wall display rack",
      canonical: "/corner-wall-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Slatwall Display Panel", slug: "slatwall-display-panel", image: "/product/Slatwall Display Panel.webp", imageAlt: "Slatwall display panel for mounting retail hooks, shelves and product accessories." },
      { title: "Slatwall Hooks & Accessories", slug: "slatwall-hooks-and-accessories", image: "/product/Slatwall Mobile Accessories Rack.webp", imageAlt: "Slatwall mobile accessories rack for displaying phone cases and mobile accessories." },
      { title: "Perforated Pegboard Wall Panel", slug: "perforated-pegboard-wall-panel", image: "/product/Perforated Pegboard Wall Panel.webp", imageAlt: "Perforated pegboard wall panel for attaching retail hooks and display accessories." },
      { title: "Grid Wall Display Panel", slug: "grid-wall-display-panel", image: "/product/Grid Wall Display Panel.webp", imageAlt: "Grid wall display panel for attaching hooks and displaying retail merchandise." },
    ],
  },
  // ===================== Promotional & Countertop Display Stands =====================
//   {
//     id: "countertop-promotional-display-stand",
//     slug: "countertop-promotional-display-stand",
//     title: "Countertop Promotional Display Stand",
//     category: "Promotional & Countertop Display Stands",
//     eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
//     brand: "Arya Insulation Pvt Ltd",

//     // Product images
//     image: "/product/countertop-promotional-display-stand.webp",
//     gallery: ["/images/products/countertop-promotional-display-stand.webp"],

//     // Hero short description
//     desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for billing counters. Custom configurations are available as per product and store requirements.",

//     // Quick specifications
//     quickSpecs: {
//       height: "Custom Height",
//       displayLevels: "Configurable Levels",
//       material: "MS Steel",
//       finish: "Powder Coated",
//     },

//     // Specifications tab
//     specs: {
//       "Rack Type": "Countertop / freestanding display stand",
//       "Material": "MS steel primary structure; MS / Acrylic may be used for compatible panels, shelves, bins, hooks or finish components as required.",
//       "Height": "As per requirement / approved drawing",
//       "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
//       "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
//       "Finish": "Powder-coated MS frame; accessory finish as specified",
//       "Brand": "Arya Insulation Pvt Ltd",
//       "Usage / Application": "Billing counters",
//     },

//     // Description tab
//     description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops countertop promotional display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS / Acrylic are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

// The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

// These display racks are intended for billing counters. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

//     // Key features
//     features: [
//       "MS steel primary frame for a structured retail display",
//       "Suitable for featured products, promotions or impulse merchandising",
//       "Customizable dimensions and display configuration",
//       "Finish and accessory options to suit the store interior",
//       "Designed to organize products and improve in-store visibility",
//     ],

//     // Customization
//     customization: [
//       "Height",
//       "Width",
//       "Depth",
//       "Display Levels",
//       "Shelf or Rail Layout",
//       "Hooks",
//       "Bins",
//       "Panels",
//       "Finish",
//       "Branding Options",
//     ],
//     customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

//     // Enquiry CTA
//     enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the countertop promotional display stand. Share your required dimensions, product details, quantity and installation location.",

//     // SEO
//     seo: {
//       title: "Countertop Promotional Stand Manufacturer | Arya Insulation",
//       description: "Arya Insulation Pvt Ltd manufactures countertop promotional display stand in MS steel. Contact us for sizes, finishes and customized display options.",
//       slug: "countertop-promotional-display-stand",
//     },

//     brochure: "",

//     // Related products (same category)
//     relatedProducts: [
//       { title: "Branded Floor Standing Promotional Display Rack", slug: "branded-floor-standing-promotional-display-rack", image: "/product/Single%20Sided%20Wall%20Gondola%20Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
//       { title: "Spinner Display Rack", slug: "spinner-display-rack", image: "/product/Socks%20Display%20Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
//       { title: "Dump Bin Display rack", slug: "dump-bin-display-rack", image: "/product/Dump Bin Display rack.webp", imageAlt: "Dump bin display rack for bulk promotional products and packaged merchandise." },
//       { title: "Clip Strip & Sachet Hanging Display rack", slug: "clip-strip-and-sachet-hanging-display-rack", image: "/product/clip-strip-and-sachet-hanging-display-rack.webp", imageAlt: "Clip strip and sachet hanging display rack for small packaged retail products." },
//     ],
//   },
  {
    id: "branded-floor-standing-promotional-display-rack",
    slug: "branded-floor-standing-promotional-display-rack",
    title: "Branded Floor Standing Promotional Display Rack",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Single%20Sided%20Wall%20Gondola%20Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall.",
    gallery: ["/images/products/branded-floor-standing-promotional-display-rack.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for fmcg brand promotions. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; MS + Branding Panels may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "FMCG brand promotions",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops branded floor standing promotional display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS + Branding Panels are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for fmcg brand promotions. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Suitable for featured products, promotions or impulse merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the branded floor standing promotional display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Branded Floor Standing Promotional Display Rack",
      description: "Explore the branded floor standing promotional display rack for highlighting featured products and promotional offers. Contact Arya Insulation for product details.",
      slug: "branded-floor-standing-promotional-display-rack",
      primaryKeyword: "branded floor standing promotional display rack",
      canonical: "/branded-floor-standing-promotional-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Spinner Display Rack", slug: "spinner-display-rack", image: "/product/Socks%20Display%20Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
      { title: "Dump Bin Display rack", slug: "dump-bin-display-rack", image: "/product/Dump Bin Display rack.webp", imageAlt: "Dump bin display rack for bulk promotional products and packaged merchandise." },
      { title: "Clip Strip & Sachet Hanging Display rack", slug: "clip-strip-and-sachet-hanging-display-rack", image: "/product/clip-strip-and-sachet-hanging-display-rack.webp", imageAlt: "Clip strip and sachet hanging display rack for small packaged retail products." },
      { title: "Brochure Display Stand", slug: "brochure-display-stand", image: "/product/Brochure Display Stand.webp", imageAlt: "Brochure display stand for organizing and presenting printed brochures." },
    ],
  },
  {
    id: "spinner-display-rack",
    slug: "spinner-display-rack",
    title: "Spinner Display Rack",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Socks%20Display%20Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks.",
    gallery: ["/images/products/spinner-display-rack.webp"],

    // Hero short description
    desc: "MS steel movable / rotating display unit by Arya Insulation Pvt Ltd, designed for small items & impulse buys. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Movable / rotating display unit",
      "Material": "MS steel primary structure; MS Wire Powder Coated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Small items & impulse buys",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops spinner display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire Powder Coated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for small items & impulse buys. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Suitable for featured products, promotions or impulse merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the spinner display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Spinner Display Rack | Arya Insulation",
      description: "Explore the spinner display rack for displaying small products in rotating retail fixtures. Contact Arya Insulation for product details.",
      slug: "spinner-display-rack",
      primaryKeyword: "spinner display rack",
      canonical: "/spinner-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Dump Bin Display rack", slug: "dump-bin-display-rack", image: "/product/Dump Bin Display rack.webp", imageAlt: "Dump bin display rack for bulk promotional products and packaged merchandise." },
      { title: "Clip Strip & Sachet Hanging Display rack", slug: "clip-strip-and-sachet-hanging-display-rack", image: "/product/clip-strip-and-sachet-hanging-display-rack.webp", imageAlt: "Clip strip and sachet hanging display rack for small packaged retail products." },
      { title: "Brochure Display Stand", slug: "brochure-display-stand", image: "/product/Brochure Display Stand.webp", imageAlt: "Brochure display stand for organizing and presenting printed brochures." },
      { title: "Portable Exhibition Display Stand", slug: "portable-exhibition-display-stand", image: "/product/Portable Exhibition Display Stand.webp", imageAlt: "Portable exhibition display stand for showcasing products at trade fairs and events." },
    ],
  },
  {
    id: "dump-bin-display-rack",
    slug: "dump-bin-display-rack",
    title: "Dump Bin Display rack",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Dump Bin Display rack.webp", imageAlt: "Dump bin display rack for bulk promotional products and packaged merchandise.",
    gallery: ["/images/products/dump-bin-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for discount & clearance offers. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; MS Wire / Corrugated may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Discount & clearance offers",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops dump bin display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. MS Wire / Corrugated are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for discount & clearance offers. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Suitable for featured products, promotions or impulse merchandising",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the dump bin display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Dump Bin Display Rack | Arya Insulation",
      description: "Explore the dump bin display rack for presenting promotional and impulse-buy products. Contact Arya Insulation for product details.",
      slug: "dump-bin-display-rack",
      primaryKeyword: "dump bin display rack",
      canonical: "/dump-bin-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Clip Strip & Sachet Hanging Display rack", slug: "clip-strip-and-sachet-hanging-display-rack", image: "/product/clip-strip-and-sachet-hanging-display-rack.webp", imageAlt: "Clip strip and sachet hanging display rack for small packaged retail products." },
      { title: "Brochure Display Stand", slug: "brochure-display-stand", image: "/product/Brochure Display Stand.webp", imageAlt: "Brochure display stand for organizing and presenting printed brochures." },
      { title: "Portable Exhibition Display Stand", slug: "portable-exhibition-display-stand", image: "/product/Portable Exhibition Display Stand.webp", imageAlt: "Portable exhibition display stand for showcasing products at trade fairs and events." },
      { title: "Countertop Promotional Display Stand", slug: "countertop-promotional-display-stand", image: "/product/countertop-promotional-display-stand.webp" },
    ],
  },
  {
    id: "clip-strip-and-sachet-hanging-display-rack",
    slug: "clip-strip-and-sachet-hanging-display-rack",
    title: "Clip Strip & Sachet Hanging Display rack",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/clip-strip-and-sachet-hanging-display-rack.webp", imageAlt: "Clip strip and sachet hanging display rack for small packaged retail products.",
    gallery: ["/images/products/clip-strip-and-sachet-hanging-display-rack.webp"],

    // Hero short description
    desc: "MS steel freestanding / wall-side display rack (as per design) by Arya Insulation Pvt Ltd, designed for hanging sachets & small packs. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Freestanding / wall-side display rack (as per design)",
      "Material": "MS steel primary structure; Plastic / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Shelves not fixed; hooks, slots or panel accessories as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Hanging sachets & small packs",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops clip strip & sachet hanging display rack for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Plastic / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for hanging sachets & small packs. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the clip strip & sachet hanging display rack. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Clip Strip & Sachet Hanging Display Rack | Arya Insulation",
      description: "Explore the clip strip & sachet hanging display rack for hanging sachets and small packaged products. Contact Arya Insulation for product details.",
      slug: "clip-strip-and-sachet-hanging-display-rack",
      primaryKeyword: "clip strip & sachet hanging display rack",
      canonical: "/clip-strip-and-sachet-hanging-display-rack",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Brochure Display Stand", slug: "brochure-display-stand", image: "/product/Brochure Display Stand.webp", imageAlt: "Brochure display stand for organizing and presenting printed brochures." },
      { title: "Portable Exhibition Display Stand", slug: "portable-exhibition-display-stand", image: "/product/Portable Exhibition Display Stand.webp", imageAlt: "Portable exhibition display stand for showcasing products at trade fairs and events." },
      { title: "Countertop Promotional Display Stand", slug: "countertop-promotional-display-stand", image: "/product/countertop-promotional-display-stand.webp" },
      { title: "Branded Floor Standing Promotional Display Rack", slug: "branded-floor-standing-promotional-display-rack", image: "/product/Single%20Sided%20Wall%20Gondola%20Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
    ],
  },
  {
    id: "brochure-display-stand",
    slug: "brochure-display-stand",
    title: "Brochure Display Stand",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Brochure Display Stand.webp", imageAlt: "Brochure display stand for organizing and presenting printed brochures.",
    gallery: ["/images/products/brochure-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for offices & exhibitions. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Acrylic / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS frame; accessory finish as specified",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Offices & exhibitions",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops brochure display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Acrylic / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for offices & exhibitions. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the brochure display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Brochure Display Stand | Arya Insulation",
      description: "Explore the brochure display stand for organising brochures and printed materials. Contact Arya Insulation for product details.",
      slug: "brochure-display-stand",
      primaryKeyword: "brochure display stand",
      canonical: "/brochure-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Portable Exhibition Display Stand", slug: "portable-exhibition-display-stand", image: "/product/Portable Exhibition Display Stand.webp", imageAlt: "Portable exhibition display stand for showcasing products at trade fairs and events." },
      { title: "Countertop Promotional Display Stand", slug: "countertop-promotional-display-stand", image: "/product/countertop-promotional-display-stand.webp" },
      { title: "Branded Floor Standing Promotional Display Rack", slug: "branded-floor-standing-promotional-display-rack", image: "/product/Single%20Sided%20Wall%20Gondola%20Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
      { title: "Spinner Display Rack", slug: "spinner-display-rack", image: "/product/Socks%20Display%20Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
    ],
  },
  {
    id: "portable-exhibition-display-stand",
    slug: "portable-exhibition-display-stand",
    title: "Portable Exhibition Display Stand",
    category: "Promotional & Countertop Display Stands",
    eyebrow: "PROMOTIONAL & COUNTERTOP DISPLAY STANDS",
    brand: "Arya Insulation Pvt Ltd",

    // Product images
    image: "/product/Portable Exhibition Display Stand.webp", imageAlt: "Portable exhibition display stand for showcasing products at trade fairs and events.",
    gallery: ["/images/products/portable-exhibition-display-stand.webp"],

    // Hero short description
    desc: "MS steel countertop / freestanding display stand by Arya Insulation Pvt Ltd, designed for trade fairs & expos. Custom configurations are available as per product and store requirements.",

    // Quick specifications
    quickSpecs: {
      height: "Custom Height",
      displayLevels: "Configurable Levels",
      material: "MS Steel",
      finish: "Powder Coated",
    },

    // Specifications tab
    specs: {
      "Rack Type": "Countertop / freestanding display stand",
      "Material": "MS steel primary structure; Aluminium / MS may be used for compatible panels, shelves, bins, hooks or finish components as required.",
      "Height": "As per requirement / approved drawing",
      "No. of Shelves / Display Levels": "Display tiers, baskets, bins or holders as per design",
      "Load Capacity": "To be confirmed by Arya Insulation Pvt Ltd according to design, dimensions and intended product weight",
      "Finish": "Powder-coated MS finish; other finishes on request",
      "Brand": "Arya Insulation Pvt Ltd",
      "Usage / Application": "Trade fairs & expos",
    },

    // Description tab
    description: `As a display rack manufacturer, Arya Insulation Pvt Ltd develops portable exhibition display stand for retail environments that need practical product presentation and organized merchandising. The MS steel primary frame is configured to suit the intended application, while the display components are selected according to the type of merchandise. Aluminium / MS are listed as typical material options in the supplied product schedule; where used, these are treated as compatible accessories, panels or finish elements alongside the MS steel structure.

The design can be discussed in terms of overall dimensions, mounting or floor-standing format, number of shelves or display levels, rail or hook arrangement, finish and optional branding. For projects involving heavier merchandise, the required load per shelf or display section must be shared so that the manufacturer can confirm a suitable configuration.

These display racks are intended for trade fairs & expos. Retailers, dealers, store planners and fit-out contractors can contact Arya Insulation Pvt Ltd with product dimensions, site measurements, quantity and preferred finish to request a suitable display rack proposal.`,

    // Key features
    features: [
      "MS steel primary frame for a structured retail display",
      "Product-specific layout planned around the merchandise",
      "Customizable dimensions and display configuration",
      "Finish and accessory options to suit the store interior",
      "Designed to organize products and improve in-store visibility",
    ],

    // Customization
    customization: [
      "Height",
      "Width",
      "Depth",
      "Display Levels",
      "Shelf or Rail Layout",
      "Hooks",
      "Bins",
      "Panels",
      "Finish",
      "Branding Options",
    ],
    customizationDescription: "Height, width, depth, display levels, shelf or rail layout, hooks, bins, panels, finish and branding options can be discussed as per project requirements.",

    // Enquiry CTA
    enquiryCta: "Request a Quote from Arya Insulation Pvt Ltd for the portable exhibition display stand. Share your required dimensions, product details, quantity and installation location.",

    // SEO
    seo: {
      title: "Portable Exhibition Display Stand | Arya Insulation",
      description: "Explore the portable exhibition display stand for presenting products at exhibitions and trade events. Contact Arya Insulation for product details.",
      slug: "portable-exhibition-display-stand",
      primaryKeyword: "portable exhibition display stand",
      canonical: "/portable-exhibition-display-stand",
    },

    brochure: "",

    // Related products (same category)
    relatedProducts: [
      { title: "Countertop Promotional Display Stand", slug: "countertop-promotional-display-stand", image: "/product/countertop-promotional-display-stand.webp" },
      { title: "Branded Floor Standing Promotional Display Rack", slug: "branded-floor-standing-promotional-display-rack", image: "/product/Single%20Sided%20Wall%20Gondola%20Rack.webp", imageAlt: "Single sided wall gondola rack for displaying merchandise against a store wall." },
      { title: "Spinner Display Rack", slug: "spinner-display-rack", image: "/product/Socks%20Display%20Rack.webp", imageAlt: "Socks display rack for organizing and showcasing packaged socks." },
      { title: "Dump Bin Display rack", slug: "dump-bin-display-rack", image: "/product/Dump Bin Display rack.webp", imageAlt: "Dump bin display rack for bulk promotional products and packaged merchandise." },
    ],
  },
];

export const slugify = (s = "") =>
  String(s)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
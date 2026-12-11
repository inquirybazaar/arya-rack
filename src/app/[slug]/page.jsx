import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { catalogue, categoryList } from "@/Data/products";
import Category from "@/components/Category";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...catalogue.map((p) => ({ slug: p.slug })), ...categoryList.map((c) => ({ slug: c.slug }))];
}

const find = (slug) => ({
  product: catalogue.find((p) => p.slug === slug),
  category: categoryList.find((c) => c.slug === slug),
});

const SITE_URL = "https://displayrackmanufacturer.co.in";

// Meta title, description and keywords for every product and category page.
// The canonical is the page's own URL: SITE_URL + "/" + slug.
const seoBySlug = {
  "magazine-and-newspaper-display-stand": {
    title: "Magazine & Newspaper Display Stand | Arya Insulation",
    description:
      "Explore the magazine & newspaper display stand for magazine and newspaper presentation. Contact Arya Insulation for product details.",
    keywords: ["magazine & newspaper display stand", "magazine display stand", "newspaper display rack", "magazine newspaper holder"],
  },
  "stainless-steel-vegetable-display-rack": {
    title: "Stainless Steel Vegetable Display Rack | Arya Insulation",
    description:
      "Explore the stainless steel vegetable display rack for fresh produce displays in grocery stores. Contact Arya Insulation for product details.",
    keywords: ["stainless steel vegetable display rack", "stainless steel vegetable rack", "SS vegetable display rack", "stainless steel produce rack"],
  },
  "end-cap-gondola-display-rack": {
    title: "End Cap Gondola Display Rack | Arya Insulation",
    description:
      "Explore the end cap gondola display rack for promotional displays at supermarket aisle ends. Contact Arya Insulation for product details.",
    keywords: ["end cap gondola display rack", "end cap display rack", "gondola end cap rack", "supermarket promotional rack"],
  },
  "medical-store-wall-display-rack": {
    title: "Medical Store Wall Display Rack | Arya Insulation",
    description:
      "Explore the medical store wall display rack for organising products in medical stores. Contact Arya Insulation for product details.",
    keywords: ["medical store wall display rack", "medical store wall rack", "medicine display shelves", "pharmacy wall rack"],
  },
  "four-way-garment-display-rack": {
    title: "Four Way Garment Display Rack | Arya Insulation",
    description:
      "Explore the four way garment display rack for presenting clothing in apparel stores. Contact Arya Insulation for product details.",
    keywords: ["four way garment display rack", "four way clothes rack", "four way garment rack", "apparel display rack"],
  },
  "floor-standing-shoe-display-rack": {
    title: "Floor Standing Shoe Display Rack | Arya Insulation",
    description:
      "Explore the floor standing shoe display rack for showcasing footwear in shoe shops. Contact Arya Insulation for product details.",
    keywords: ["floor standing shoe display rack", "floor shoe display rack", "standing shoe rack for shop", "footwear display stand"],
  },
  "medicine-drawer-storage-rack": {
    title: "Medicine Drawer Storage Rack | Arya Insulation",
    description:
      "Explore the medicine drawer storage rack for medicine storage in chemist shops. Contact Arya Insulation for product details.",
    keywords: ["medicine drawer storage rack", "medicine drawer rack", "medicine storage cabinet", "pharmacy drawer storage"],
  },
  "single-sided-wall-gondola-rack": {
    title: "Single Sided Wall Gondola Rack | Arya Insulation",
    description:
      "Explore the single sided wall gondola rack for wall-side merchandising in supermarkets. Contact Arya Insulation for product details.",
    keywords: ["single sided wall gondola rack", "single sided gondola rack", "wall gondola rack", "single sided supermarket rack"],
  },
  "bakery-snacks-confectionery-display-racks": {
    title: "Bakery & Confectionery Display Racks | Arya Insulation",
    description:
      "Browse bakery and confectionery display racks for snacks and baked goods in retail stores. Explore options from Arya Insulation.",
    keywords: ["bakery and confectionery display racks", "bakery display racks", "snacks display stands", "confectionery display racks"],
  },
  "perforated-back-panel-grocery-rack": {
    title: "Perforated Back Panel Grocery Rack | Arya Insulation",
    description:
      "Explore the perforated back panel grocery rack for organising grocery products on retail shelves. Contact Arya Insulation for product details.",
    keywords: ["perforated back panel grocery rack", "perforated back panel rack", "grocery display rack", "perforated supermarket rack"],
  },
  "wall-channel-shelving-system": {
    title: "Wall Channel Shelving System | Arya Insulation",
    description:
      "Explore the wall channel shelving system for organising merchandise on retail walls. Contact Arya Insulation for product details.",
    keywords: ["wall channel shelving system", "wall channel shelving", "channel wall display system", "retail wall shelving"],
  },
  "stackable-vegetable-rack": {
    title: "Stackable Vegetable Rack | Arya Insulation",
    description:
      "Explore the stackable vegetable rack for displaying vegetables in grocery shops. Contact Arya Insulation for product details.",
    keywords: ["stackable vegetable rack", "stackable vegetable rack", "stackable produce display rack", "modular vegetable rack"],
  },
  "slatwall-display-panel": {
    title: "Slatwall Display Panel | Arya Insulation",
    description:
      "Explore the slatwall display panel for flexible wall merchandising in retail stores. Contact Arya Insulation for product details.",
    keywords: ["slatwall display panel", "slatwall panel", "retail slatwall display panel", "slatwall wall display system"],
  },
  "imitation-jewellery-display-rack": {
    title: "Imitation Jewellery Display Rack | Arya Insulation",
    description:
      "Explore the imitation jewellery display rack for presenting fashion jewellery in retail stores. Contact Arya Insulation for product details.",
    keywords: ["imitation jewellery display rack", "artificial jewellery display rack", "imitation jewellery stand", "fashion jewellery display"],
  },
  "medicine-strip-storage-bin-rack": {
    title: "Medicine Strip Storage Bin Rack | Arya Insulation",
    description:
      "Explore the medicine strip storage bin rack for sorting medicine strips in pharmacy spaces. Contact Arya Insulation for product details.",
    keywords: ["medicine strip storage bin rack", "medicine strip storage rack", "tablet strip bin rack", "pharmacy medicine bin rack"],
  },
  "shoe-display-rack": {
    title: "Shoe Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the shoe display rack for showcasing footwear in shoe shops. Contact Arya Insulation for product details.",
    keywords: ["shoe display rack", "shoe rack for shop", "shoe display stand", "shoe store display rack"],
  },
  "door-handle-and-lock-display-board": {
    title: "Door Handle & Lock Display Board | Arya Insulation",
    description:
      "Explore the door handle & lock display board for presenting door hardware and lock ranges. Contact Arya Insulation for product details.",
    keywords: ["door handle & lock display board", "door handle display board", "lock display board", "hardware fittings display panel"],
  },
  "chocolate-and-candy-confectionery-display-stand": {
    title: "Chocolate & Candy Confectionery Display Stand",
    description:
      "Explore the chocolate & candy confectionery display stand for displaying sweets and confectionery at retail counters. Contact Arya Insulation for product details.",
    keywords: ["chocolate & candy confectionery display stand", "chocolate display stand", "candy display rack", "confectionery display stand"],
  },
  "double-sided-gondola-supermarket-rack": {
    title: "Double Sided Gondola Supermarket Rack | Arya Insulation",
    description:
      "Explore the double sided gondola supermarket rack for merchandising products on both sides of supermarket aisles. Contact Arya Insulation for product details.",
    keywords: ["double sided gondola supermarket rack", "double sided gondola rack", "double sided supermarket rack", "gondola supermarket rack manufacturer"],
  },
  "perfume-display-rack": {
    title: "Perfume Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the perfume display rack for displaying fragrances in beauty and retail stores. Contact Arya Insulation for product details.",
    keywords: ["perfume display rack", "perfume display stand", "perfume shop rack", "fragrance display rack"],
  },
  "onion-and-potato-storage-display-rack": {
    title: "Onion & Potato Storage Display Rack | Arya Insulation",
    description:
      "Explore the onion & potato storage display rack for storing and displaying onions and potatoes in produce shops. Contact Arya Insulation for product details.",
    keywords: ["onion & potato storage display rack", "onion potato storage rack", "onion display rack", "potato display rack"],
  },
  "book-display-rack": {
    title: "Book Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the book display rack for displaying books in bookstores and retail spaces. Contact Arya Insulation for product details.",
    keywords: ["book display rack", "book display stand", "bookshop display rack", "retail book shelving"],
  },
  "nesting-table-garment-display": {
    title: "Nesting Table Garment Display | Arya Insulation",
    description:
      "Explore the nesting table garment display for presenting folded garments in apparel stores. Contact Arya Insulation for product details.",
    keywords: ["nesting table garment display", "nesting display tables", "garment nesting table", "retail nesting table display"],
  },
  "wall-display-rack": {
    title: "Wall Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the wall display rack for making use of wall space in retail stores. Contact Arya Insulation for product details.",
    keywords: ["wall display rack", "wall display rack", "wall mounted display shelving", "retail wall rack"],
  },
  "clip-strip-and-sachet-hanging-display-rack": {
    title: "Clip Strip & Sachet Hanging Display Rack | Arya Insulation",
    description:
      "Explore the clip strip & sachet hanging display rack for hanging sachets and small packaged products. Contact Arya Insulation for product details.",
    keywords: ["clip strip & sachet hanging display rack", "clip strip display", "sachet hanging rack", "impulse product display strip"],
  },
  "countertop-healthcare-display-stand": {
    title: "Countertop Healthcare Display Stand | Arya Insulation",
    description:
      "Explore the countertop healthcare display stand for displaying healthcare products on retail counters. Contact Arya Insulation for product details.",
    keywords: ["countertop healthcare display stand", "healthcare countertop display stand", "pharmacy countertop stand", "medical product display stand"],
  },
  "electrical-items-display-rack": {
    title: "Electrical Items Display Rack | Arya Insulation",
    description:
      "Explore the electrical items display rack for organising electrical supplies in retail stores. Contact Arya Insulation for product details.",
    keywords: ["electrical items display rack", "electrical goods display rack", "electrical shop rack", "electrical accessories shelving"],
  },
  "vegetable-display-stand": {
    title: "Vegetable Display Stand | Arya Insulation",
    description:
      "Explore the vegetable display stand for presenting fresh vegetables in grocery shops. Contact Arya Insulation for product details.",
    keywords: ["vegetable display stand", "vegetable display stand", "vegetable rack for shops", "vegetable display rack"],
  },
  "wall-mounted-vegetable-display-rack": {
    title: "Wall Mounted Vegetable Display Rack | Arya Insulation",
    description:
      "Explore the wall mounted vegetable display rack for displaying produce while saving floor space. Contact Arya Insulation for product details.",
    keywords: ["wall mounted vegetable display rack", "wall mounted vegetable rack", "wall vegetable display stand", "wall mounted produce rack"],
  },
  "chips-display-rack": {
    title: "Chips Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the chips display rack for displaying packaged chips in shops. Contact Arya Insulation for product details.",
    keywords: ["chips display rack", "chips display stand", "potato chips display rack", "snack display rack"],
  },
  "rusk-and-toast-display-rack": {
    title: "Rusk & Toast Display Rack in Delhi| Arya Insulation",
    description:
      "Explore the rusk & toast display rack for presenting rusk and toast packets in stores. Contact Arya Insulation for product details.",
    keywords: ["rusk & toast display rack", "rusk display rack", "toast display stand", "bakery rusk rack"],
  },
  "saree-display-rack": {
    title: "Saree Display Rack in Delhi | Arya Insulation",
    description:
      "Explore the saree display rack for organising sarees in clothing stores. Contact Arya Insulation for product details.",
    keywords: ["saree display rack", "saree display stand", "saree rack for shop", "saree showroom display rack"],
  },
  "footwear-shoe-display-racks": {
    title: "Footwear & Shoe Display Racks | Arya Insulation",
    description:
      "Browse footwear & shoe display racks for shoes and footwear in organised retail displays. Explore rack options from Arya Insulation for your store.",
    keywords: ["shoe and footwear display racks", "shoe display rack manufacturer", "footwear shop display racks", "shoe store shelving"],
  },
  "fruit-and-vegetable-display-rack": {
    title: "Fruit & Vegetable Display Rack | Arya Insulation",
    description:
      "Explore the fruit & vegetable display rack for presenting fresh produce in grocery stores. Contact Arya Insulation for product details.",
    keywords: ["fruit & vegetable display rack", "fruit display rack", "vegetable display rack", "fruit and vegetable rack manufacturer"],
  },
  "sanitaryware-display-rack": {
    title: "Sanitaryware Display Rack | Arya Insulation",
    description:
      "Explore the sanitaryware display rack for displaying sanitaryware in bathroom and tile showrooms. Contact Arya Insulation for product details.",
    keywords: ["sanitaryware display rack", "sanitaryware display stand", "bathroom showroom display rack", "sanitaryware shop rack"],
  },
  "lubricant-oil-display-rack": {
    title: "Lubricant Oil Display Rack | Arya Insulation",
    description:
      "Explore the lubricant oil display rack for presenting lubricant products in automotive stores. Contact Arya Insulation for product details.",
    keywords: ["lubricant oil display rack", "lubricant oil display rack", "engine oil display stand", "oil bottle display rack"],
  },
  "notebook-display-rack": {
    title: "Notebook Display Rack | Arya Insulation",
    description:
      "Explore the notebook display rack for displaying notebooks in stationery shops. Contact Arya Insulation for product details.",
    keywords: ["notebook display rack", "notebook display stand", "copy display rack", "notebook shop shelving"],
  },
  "garment-clothing-display-racks": {
    title: "Garment & Clothing Display Racks | Arya Insulation",
    description:
      "Browse garment & clothing display racks for clothing and apparel across garment stores. Explore rack options from Arya Insulation for your store.",
    keywords: ["garment and clothing display racks", "clothing display racks", "garment showroom racks", "clothes display stands"],
  },
  "biscuit-and-cookie-display-rack": {
    title: "Biscuit & Cookie Display Rack | Arya Insulation",
    description:
      "Explore the biscuit & cookie display rack for displaying biscuits and cookies in retail stores. Contact Arya Insulation for product details.",
    keywords: ["biscuit & cookie display rack", "biscuit display rack", "cookie display stand", "biscuit shop shelving"],
  },
  "mobile-electronics-display-racks": {
    title: "Mobile & Electronics Display Racks | Arya Insulation",
    description:
      "Browse mobile & electronics display racks for mobile phones, electronics and accessories. Explore rack options from Arya Insulation for your store.",
    keywords: ["mobile and electronics display racks", "mobile shop display racks", "electronics store racks", "mobile accessories display stands"],
  },
  "two-way-garment-display-rack": {
    title: "Two Way Garment Display Rack | Arya Insulation",
    description:
      "Explore the two way garment display rack for presenting garments from multiple sides. Contact Arya Insulation for product details.",
    keywords: ["two way garment display rack", "two way clothes rack", "two way garment display stand", "double arm clothing rack"],
  },
  "innerwear-display-rack": {
    title: "Innerwear Display Rack | Arya Insulation",
    description:
      "Explore the innerwear display rack for organising innerwear in apparel stores. Contact Arya Insulation for product details.",
    keywords: ["innerwear display rack", "innerwear display stand", "underwear display rack", "lingerie display rack"],
  },
  "fastener-bin-display-rack": {
    title: "Fastener Bin Display Rack | Arya Insulation",
    description:
      "Explore the fastener bin display rack for sorting fasteners and small hardware items. Contact Arya Insulation for product details.",
    keywords: ["fastener bin display rack", "fastener bin rack", "screw and nut display bins", "hardware bin display rack"],
  },
  "ladies-and-kids-footwear-display-rack": {
    title: "Ladies & Kids Footwear Display Rack | Arya Insulation",
    description:
      "Explore the ladies & kids footwear display rack for displaying footwear for women and children. Contact Arya Insulation for product details.",
    keywords: ["ladies & kids footwear display rack", "ladies footwear display rack", "kids shoe display rack", "women footwear rack"],
  },
  "rolling-garment-rack": {
    title: "Rolling Garment Rack | Arya Insulation",
    description:
      "Explore the rolling garment rack for moving and organising garments in clothing stores. Contact Arya Insulation for product details.",
    keywords: ["rolling garment rack", "rolling clothes rack", "garment rack on wheels", "portable garment rack"],
  },
  "mobile-accessories-display-rack": {
    title: "Mobile Accessories Display Rack | Arya Insulation",
    description:
      "Explore the mobile accessories display rack for displaying mobile accessories in retail stores. Contact Arya Insulation for product details.",
    keywords: ["mobile accessories display rack", "mobile accessories rack", "mobile shop display rack", "phone accessories display stand"],
  },
  "stationery-book-toy-display-racks": {
    title: "Stationery, Book & Toy Racks | Arya Insulation",
    description:
      "Browse stationery, book & toy display racks for books, stationery and toys in retail stores. Explore rack options from Arya Insulation for your store.",
    keywords: ["stationery, book and toy display racks", "stationery shop display racks", "book display racks", "toy store shelving"],
  },
  "slatwall-hooks-and-accessories": {
    title: "Slatwall Hooks & Accessories | Arya Insulation",
    description:
      "Explore the slatwall hooks & accessories for hanging merchandise on slatwall systems. Contact Arya Insulation for product details.",
    keywords: ["slatwall hooks & accessories display rack", "slatwall hooks", "slatwall accessories", "retail slatwall fittings"],
  },
  "tyre-display-rack": {
    title: "Tyre Display Rack in New Delhi | Arya Insulation",
    description:
      "Explore the tyre display rack for displaying tyres in automotive shops. Contact Arya Insulation for product details.",
    keywords: ["tyre display rack", "tyre display stand", "tyre showroom rack", "tire display rack"],
  },
  "cosmetic-beauty-accessories-display-racks": {
    title: "Cosmetic & Beauty Display Racks | Arya Insulation",
    description:
      "Browse cosmetic, beauty & accessories display racks for cosmetics, skincare and beauty accessories. Explore rack options from Arya Insulation for your store.",
    keywords: ["cosmetic and beauty display racks", "cosmetics shop display racks", "beauty product display stands", "accessory display racks"],
  },
  "automobile-spare-parts-display-rack": {
    title: "Automobile Spare Parts Display Rack | Arya Insulation",
    description:
      "Explore the automobile spare parts display rack for organising automotive spare parts. Contact Arya Insulation for product details.",
    keywords: ["automobile spare parts display rack", "auto spare parts display rack", "automobile parts shelving", "car parts display rack"],
  },
  "skin-care-products-display-rack": {
    title: "Skin Care Products Display Rack | Arya Insulation",
    description:
      "Explore the skin care products display rack for displaying skincare products in beauty stores. Contact Arya Insulation for product details.",
    keywords: ["skin care products display rack", "skincare display rack", "skin care product stand", "skincare shop shelving"],
  },
  "wooden-finish-supermarket-rack": {
    title: "Wooden Finish Supermarket Rack | Arya Insulation",
    description:
      "Explore the wooden finish supermarket rack for organising products in supermarkets and grocery stores. Contact Arya Insulation for product details.",
    keywords: ["wooden finish supermarket rack", "wooden finish display rack", "wooden supermarket rack", "wood finish retail shelving"],
  },
  "grid-wall-display-panel": {
    title: "Grid Wall Display Panel | Arya Insulation",
    description:
      "Explore the grid wall display panel for displaying merchandise on grid wall systems. Contact Arya Insulation for product details.",
    keywords: ["grid wall display panel", "gridwall display panel", "grid wall panel", "retail grid display system"],
  },
  "mobile-phone-display-counter": {
    title: "Mobile Phone Display Counter | Arya Insulation",
    description:
      "Explore the mobile phone display counter for presenting mobile phones in retail showrooms. Contact Arya Insulation for product details.",
    keywords: ["mobile phone display counter", "mobile display counter", "mobile phone shop counter", "phone display counter"],
  },
  "pharmacy-counter-display-rack": {
    title: "Pharmacy Counter Display Rack | Arya Insulation",
    description:
      "Explore the pharmacy counter display rack for organising pharmacy products at store counters. Contact Arya Insulation for product details.",
    keywords: ["pharmacy counter display rack", "pharmacy counter rack", "medicine counter display stand", "pharmacy display counter"],
  },
  "supermarket-grocery-display-racks": {
    title: "Supermarket & Grocery Display Racks | Arya Insulation",
    description:
      "Browse supermarket & grocery display racks for grocery merchandising and organised supermarket aisles. Explore rack options from Arya Insulation for your store.",
    keywords: ["supermarket and grocery display racks", "supermarket rack manufacturer", "grocery store display racks", "supermarket shelving systems"],
  },
  "double-rail-garment-display-rack": {
    title: "Double Rail Garment Display Rack | Arya Insulation",
    description:
      "Explore the double rail garment display rack for hanging apparel in clothing stores. Contact Arya Insulation for product details.",
    keywords: ["double rail garment display rack", "double rail clothes rack", "double rail garment rack", "double bar clothing rack"],
  },
  "aluminium-profile-wall-display-system": {
    title: "Aluminium Profile Wall Display System | Arya Insulation",
    description:
      "Explore the aluminium profile wall display system for organising merchandise on wall display systems. Contact Arya Insulation for product details.",
    keywords: ["aluminium profile wall display system", "aluminium profile display system", "aluminium wall display", "aluminium retail shelving"],
  },
  "stepped-fruit-display-rack": {
    title: "Stepped Fruit Display Rack | Arya Insulation",
    description:
      "Explore the stepped fruit display rack for displaying fresh fruit in grocery stores. Contact Arya Insulation for product details.",
    keywords: ["stepped fruit display rack", "stepped fruit rack", "tiered fruit display stand", "multi level fruit display rack"],
  },
  "earphone-and-headphone-display-stand": {
    title: "Earphone & Headphone Display Stand | Arya Insulation",
    description:
      "Explore the earphone & headphone display stand for showcasing audio accessories in electronics shops. Contact Arya Insulation for product details.",
    keywords: ["earphone & headphone display stand", "earphone display stand", "headphone display rack", "headset display stand"],
  },
  "shelf-wall-display-rack": {
    title: "Shelf Wall Display Rack | Arya Insulation",
    description:
      "Explore the shelf wall display rack for organising retail merchandise along store walls. Contact Arya Insulation for product details.",
    keywords: ["shelf wall display rack", "wall shelf display rack", "wall display shelving", "retail wall shelf rack"],
  },
  "sunglasses-and-optical-display-stand": {
    title: "Sunglasses & Optical Display Stand | Arya Insulation",
    description:
      "Explore the sunglasses & optical display stand for presenting eyewear in optical stores. Contact Arya Insulation for product details.",
    keywords: ["sunglasses & optical display stand", "sunglasses display stand", "optical display rack", "eyewear display stand"],
  },
  "toy-display-rack": {
    title: "Toy Display Rack | Arya Insulation",
    description:
      "Explore the toy display rack for displaying toys in retail stores. Contact Arya Insulation for product details.",
    keywords: ["toy display rack", "toy shop display rack", "toy display stand", "kids toys shelving"],
  },
  "plywood-and-laminate-display-rack": {
    title: "Plywood & Laminate Display Rack | Arya Insulation",
    description:
      "Explore the plywood & laminate display rack for presenting plywood and laminate samples. Contact Arya Insulation for product details.",
    keywords: ["plywood & laminate display rack", "plywood display rack", "laminate display rack", "laminate sample display stand"],
  },
  "pipe-and-fittings-display-rack": {
    title: "Pipe & Fittings Display Rack | Arya Insulation",
    description:
      "Explore the pipe & fittings display rack for organising pipes and fittings in hardware stores. Contact Arya Insulation for product details.",
    keywords: ["pipe & fittings display rack", "pipe display rack", "pipe fittings rack", "plumbing fittings display stand"],
  },
  "revolving-mobile-accessories-stand": {
    title: "Revolving Mobile Accessories Stand | Arya Insulation",
    description:
      "Explore the revolving mobile accessories stand for displaying mobile accessories in a compact retail footprint. Contact Arya Insulation for product details.",
    keywords: ["revolving mobile accessories stand", "revolving mobile accessories stand", "rotating phone accessories rack", "mobile display spinner"],
  },
  "namkeen-and-snacks-display-rack": {
    title: "Namkeen & Snacks Display Rack | Arya Insulation",
    description:
      "Explore the namkeen & snacks display rack for presenting namkeen and packaged snacks in shops. Contact Arya Insulation for product details.",
    keywords: ["namkeen & snacks display rack", "namkeen display rack", "snacks display stand", "snack shop rack"],
  },
  "tv-display-wall-rack": {
    title: "TV Display Wall Rack in New Delhi | Arya Insulation",
    description:
      "Explore the tv display wall rack for displaying televisions in electronics showrooms. Contact Arya Insulation for product details.",
    keywords: ["tv display wall rack", "TV display wall rack", "television display stand", "TV showroom display rack"],
  },
  "tablet-and-laptop-display-table": {
    title: "Tablet & Laptop Display Table | Arya Insulation",
    description:
      "Explore the tablet & laptop display table for presenting tablets and laptops in electronics stores. Contact Arya Insulation for product details.",
    keywords: ["tablet & laptop display table", "tablet display table", "laptop display table", "electronics display table"],
  },
  "wall-mounted-bracket-shelf-rack": {
    title: "Wall Mounted Bracket Shelf Rack | Arya Insulation",
    description:
      "Explore the wall mounted bracket shelf rack for adding wall-side shelving to retail spaces. Contact Arya Insulation for product details.",
    keywords: ["wall mounted bracket shelf rack", "wall bracket shelf rack", "wall mounted bracket shelving", "retail wall shelf"],
  },
  "perforated-pegboard-wall-panel": {
    title: "Perforated Pegboard Wall Panel | Arya Insulation",
    description:
      "Explore the perforated pegboard wall panel for hanging tools and merchandise on pegboard panels. Contact Arya Insulation for product details.",
    keywords: ["perforated pegboard wall panel", "perforated pegboard panel", "pegboard wall display", "metal pegboard panel"],
  },
  "gravity-bin-dry-fruit-display-rack": {
    title: "Gravity Bin Dry Fruit Display Rack | Arya Insulation",
    description:
      "Explore the gravity bin dry fruit display rack for displaying dry fruits in grocery and retail stores. Contact Arya Insulation for product details.",
    keywords: ["gravity bin dry fruit display rack", "gravity bin display rack", "dry fruit display rack", "gravity bin rack manufacturer"],
  },
  "makeup-counter-display-unit": {
    title: "Makeup Counter Display Unit | Arya Insulation",
    description:
      "Explore the makeup counter display unit for presenting makeup products at retail counters. Contact Arya Insulation for product details.",
    keywords: ["makeup counter display unit", "makeup display counter", "makeup counter unit", "cosmetic counter display"],
  },
  "tiles-display-rack": {
    title: "Tiles Display Rack | Arya Insulation",
    description:
      "Explore the tiles display rack for displaying tile samples in showrooms. Contact Arya Insulation for product details.",
    keywords: ["tiles display rack", "tile display rack", "tiles showroom display stand", "tile sample display rack"],
  },
  "slipper-and-chappal-display-rack": {
    title: "Slipper & Chappal Display Rack | Arya Insulation",
    description:
      "Explore the slipper & chappal display rack for organising slippers and chappals in footwear shops. Contact Arya Insulation for product details.",
    keywords: ["slipper & chappal display rack", "slipper display rack", "chappal stand for shop", "footwear slipper rack"],
  },
  "round-garment-display-rack": {
    title: "Round Garment Display Rack | Arya Insulation",
    description:
      "Explore the round garment display rack for presenting clothing around a retail floor display. Contact Arya Insulation for product details.",
    keywords: ["round garment display rack", "round clothes display rack", "round garment rack", "circular garment display stand"],
  },
  "gondola-wall-shelving-unit": {
    title: "Gondola Wall Shelving Unit | Arya Insulation",
    description:
      "Explore the gondola wall shelving unit for organising products along supermarket walls. Contact Arya Insulation for product details.",
    keywords: ["gondola wall shelving unit", "gondola wall shelving", "wall gondola shelf unit", "supermarket wall shelving"],
  },
  "bathroom-fittings-display-panel": {
    title: "Bathroom Fittings Display Panel | Arya Insulation",
    description:
      "Explore the bathroom fittings display panel for displaying bathroom fittings in showrooms. Contact Arya Insulation for product details.",
    keywords: ["bathroom fittings display panel", "bathroom fittings display panel", "tap display panel", "bathroom accessories display board"],
  },
  "cosmetic-display-rack": {
    title: "Cosmetic Display Rack | Arya Insulation",
    description:
      "Explore the cosmetic display rack for presenting cosmetics in beauty stores. Contact Arya Insulation for product details.",
    keywords: ["cosmetic display rack", "cosmetic display rack", "cosmetics shop rack", "beauty products display rack"],
  },
  "wall-mounted-wooden-display-rack": {
    title: "Wall Mounted Wooden Display Rack | Arya Insulation",
    description:
      "Explore the wall mounted wooden display rack for displaying products on wooden wall shelving. Contact Arya Insulation for product details.",
    keywords: ["wall mounted wooden display rack", "wooden wall display rack", "wall mounted wood shelves", "wooden retail display rack"],
  },
  "cup-cake-display-stand": {
    title: "Cup Cake Display Stand | Arya Insulation",
    description:
      "Explore the cup cake display stand for presenting cupcakes in bakeries and cafes. Contact Arya Insulation for product details.",
    keywords: ["cup cake display stand", "cupcake display stand", "cupcake display rack", "bakery countertop display stand"],
  },
  "brochure-display-stand": {
    title: "Brochure Display Stand | Arya Insulation",
    description:
      "Explore the brochure display stand for organising brochures and printed materials. Contact Arya Insulation for product details.",
    keywords: ["brochure display stand", "brochure stand", "leaflet display stand", "brochure holder rack"],
  },
  "spinner-display-rack": {
    title: "Spinner Display Rack | Arya Insulation",
    description:
      "Explore the spinner display rack for displaying small products in rotating retail fixtures. Contact Arya Insulation for product details.",
    keywords: ["spinner display rack", "spinner display stand", "rotating display rack", "revolving retail display rack"],
  },
  "dump-bin-display-rack": {
    title: "Dump Bin Display Rack | Arya Insulation",
    description:
      "Explore the dump bin display rack for presenting promotional and impulse-buy products. Contact Arya Insulation for product details.",
    keywords: ["dump bin display rack", "dump bin display", "dump bin rack", "promotional dump bin stand"],
  },
  "cosmetic-display-stand": {
    title: "Cosmetic Display Stand | Arya Insulation",
    description:
      "Explore the cosmetic display stand for displaying beauty products in stores. Contact Arya Insulation for product details.",
    keywords: ["cosmetic display stand", "cosmetic display stand", "makeup display stand", "cosmetics product stand"],
  },
  "corner-gondola-display-rack": {
    title: "Corner Gondola Display Rack | Arya Insulation",
    description:
      "Explore the corner gondola display rack for making use of corner space in supermarkets. Contact Arya Insulation for product details.",
    keywords: ["corner gondola display rack", "corner gondola rack", "corner supermarket display rack", "retail corner rack"],
  },
  "school-bag-display-rack": {
    title: "School Bag Display Rack | Arya Insulation",
    description:
      "Explore the school bag display rack for displaying school bags in retail shops. Contact Arya Insulation for product details.",
    keywords: ["school bag display rack", "school bag display stand", "bag display rack", "backpack display rack"],
  },
  "countertop-cosmetic-display-stand": {
    title: "Countertop Cosmetic Display Stand | Arya Insulation",
    description:
      "Explore the countertop cosmetic display stand for presenting cosmetics on retail counters. Contact Arya Insulation for product details.",
    keywords: ["countertop cosmetic display stand", "countertop makeup display stand", "cosmetic counter stand", "beauty product countertop display"],
  },
  "bakery-bread-display-rack": {
    title: "Bakery Bread Display Rack | Arya Insulation",
    description:
      "Explore the bakery bread display rack for displaying bread in bakeries and food stores. Contact Arya Insulation for product details.",
    keywords: ["bakery bread display rack", "bakery bread rack", "bread display stand", "bakery display shelving"],
  },
  "fruit-vegetable-display-racks": {
    title: "Fruit & Vegetable Display Racks | Arya Insulation",
    description:
      "Browse fruit & vegetable display racks for fresh produce displays in grocery shops. Explore rack options from Arya Insulation for your store.",
    keywords: ["fruit and vegetable display racks", "fruit display rack manufacturer", "vegetable display rack", "produce display racks"],
  },
  "cake-display-rack": {
    title: "Cake Display Rack in New Delhi | Arya Insulation",
    description:
      "Explore the cake display rack for presenting cakes in bakeries and cake shops. Contact Arya Insulation for product details.",
    keywords: ["cake display rack", "cake display rack", "cake shop display stand", "bakery cake display"],
  },
  "sports-shoe-display-rack": {
    title: "Sports Shoe Display Rack | Arya Insulation",
    description:
      "Explore the sports shoe display rack for showcasing sports footwear in shoe stores. Contact Arya Insulation for product details.",
    keywords: ["sports shoe display rack", "sports shoe display stand", "sneaker display rack", "sports footwear rack"],
  },
  "electronics-gondola-display-rack": {
    title: "Electronics Gondola Display Rack | Arya Insulation",
    description:
      "Explore the electronics gondola display rack for displaying electronic products in retail showrooms. Contact Arya Insulation for product details.",
    keywords: ["electronics gondola display rack", "electronics gondola rack", "electronics store display rack", "electronic accessories shelving"],
  },
  "island-fruit-and-vegetable-display-table": {
    title: "Island Fruit & Vegetable Display Table | Arya Insulation",
    description:
      "Explore the island fruit & vegetable display table for presenting fresh produce in grocery stores. Contact Arya Insulation for product details.",
    keywords: ["island fruit & vegetable display table", "island vegetable display table", "fruit display table", "supermarket produce island"],
  },
  "wall-mounted-shoe-display-rack": {
    title: "Wall Mounted Shoe Display Rack | Arya Insulation",
    description:
      "Explore the wall mounted shoe display rack for displaying shoes while using wall space. Contact Arya Insulation for product details.",
    keywords: ["wall mounted shoe display rack", "wall shoe display rack", "wall mounted footwear rack", "shoe display wall shelves"],
  },
  "heavy-duty-supermarket-storage-rack": {
    title: "Heavy Duty Supermarket Storage Rack | Arya Insulation",
    description:
      "Explore the heavy duty supermarket storage rack for storing retail stock and supplies in supermarkets. Contact Arya Insulation for product details.",
    keywords: ["heavy duty supermarket storage rack", "heavy duty supermarket rack", "supermarket storage shelving", "heavy duty retail rack"],
  },
  "home-appliance-display-rack": {
    title: "Home Appliance Display Rack | Arya Insulation",
    description:
      "Explore the home appliance display rack for presenting home appliances in retail showrooms. Contact Arya Insulation for product details.",
    keywords: ["home appliance display rack", "home appliance display rack", "appliance showroom rack", "electronics appliance display stand"],
  },
  "rice-and-pulses-bin-display-rack": {
    title: "Rice & Pulses Bin Display Rack | Arya Insulation",
    description:
      "Explore the rice & pulses bin display rack for storing and presenting rice and pulses in grocery shops. Contact Arya Insulation for product details.",
    keywords: ["rice & pulses bin display rack", "rice and pulses bin rack", "grocery bin display rack", "grain storage display bins"],
  },
  "smartwatch-display-stand": {
    title: "Smartwatch Display Stand | Arya Insulation",
    description:
      "Explore the smartwatch display stand for showcasing smartwatches in electronics stores. Contact Arya Insulation for product details.",
    keywords: ["smartwatch display stand", "smart watch display stand", "smartwatch display rack", "watch display stand"],
  },
  "basket-type-fruit-display-rack": {
    title: "Basket Type Fruit Display Rack | Arya Insulation",
    description:
      "Explore the basket type fruit display rack for displaying fruit in grocery and produce shops. Contact Arya Insulation for product details.",
    keywords: ["basket type fruit display rack", "basket fruit display rack", "fruit basket display stand", "fruit rack with baskets"],
  },
  "wall-mounted-garment-display-rack": {
    title: "Wall Mounted Garment Display Rack | Arya Insulation",
    description:
      "Explore the wall mounted garment display rack for presenting clothing along store walls. Contact Arya Insulation for product details.",
    keywords: ["wall mounted garment display rack", "wall mounted clothes rack", "wall garment display rack", "clothing wall rack"],
  },
  "corner-wall-display-rack": {
    title: "Corner Wall Display Rack | Arya Insulation",
    description:
      "Explore the corner wall display rack for using corner wall space for retail products. Contact Arya Insulation for product details.",
    keywords: ["corner wall display rack", "corner wall rack", "corner display shelving", "corner wall display stand"],
  },
  "portable-exhibition-display-stand": {
    title: "Portable Exhibition Display Stand | Arya Insulation",
    description:
      "Explore the portable exhibition display stand for presenting products at exhibitions and trade events. Contact Arya Insulation for product details.",
    keywords: ["portable exhibition display stand", "portable exhibition stand", "exhibition display stand", "portable promotional display stand"],
  },
  "wall-mounted-cosmetic-display-rack": {
    title: "Wall Mounted Cosmetic Display Rack | Arya Insulation",
    description:
      "Explore the wall mounted cosmetic display rack for displaying cosmetics on retail walls. Contact Arya Insulation for product details.",
    keywords: ["wall mounted cosmetic display rack", "wall mounted cosmetic rack", "wall cosmetics display stand", "beauty wall shelving"],
  },
  "single-rail-clothes-display-rack": {
    title: "Single Rail Clothes Display Rack | Arya Insulation",
    description:
      "Explore the single rail clothes display rack for hanging clothing in apparel stores. Contact Arya Insulation for product details.",
    keywords: ["single rail clothes display rack", "single rail clothes rack", "single rail garment rack", "clothing hanging rack"],
  },
  "countertop-bread-basket-stand": {
    title: "Countertop Bread Basket Stand | Arya Insulation",
    description:
      "Explore the countertop bread basket stand for displaying bread and bakery items on counters. Contact Arya Insulation for product details.",
    keywords: ["countertop bread basket stand", "bread basket display stand", "countertop bread stand", "bakery bread basket rack"],
  },
  "medicine-display-cabinet": {
    title: "Medicine Display Cabinet | Arya Insulation",
    description:
      "Explore the medicine display cabinet for organising medicines in chemist shops. Contact Arya Insulation for product details.",
    keywords: ["medicine display cabinet", "medicine cabinet for pharmacy", "medicine display cabinet", "medical store display cabinet"],
  },
  "tool-display-pegboard-rack": {
    title: "Tool Display Pegboard Rack | Arya Insulation",
    description:
      "Explore tool display pegboard racks in New Delhi for organised tool storage and easy access. Contact Arya Insulation for durable, space-saving display solutions.",
    keywords: ["tool display pegboard rack", "tool pegboard display", "tool display rack", "pegboard tool stand"],
  },
  "perforated-pharmacy-display-rack": {
    title: "Perforated Pharmacy Display Rack | Arya Insulation",
    description:
      "Explore the perforated pharmacy display rack for displaying pharmacy products with peg and shelf options. Contact Arya Insulation for product details.",
    keywords: ["perforated pharmacy display rack", "perforated pharmacy rack", "pharmacy pegboard display", "perforated medicine rack"],
  },
  "slatwall-mobile-accessories-rack": {
    title: "Slatwall Mobile Accessories Rack | Arya Insulation",
    description:
      "Explore the slatwall mobile accessories rack for presenting mobile accessories on slatwall panels. Contact Arya Insulation for product details.",
    keywords: ["slatwall mobile accessories rack", "slatwall mobile accessories display", "mobile slatwall rack", "phone accessories slatwall"],
  },
  "gift-items-display-rack": {
    title: "Gift Items Display Rack | Arya Insulation",
    description:
      "Explore the gift items display rack for displaying gift products in retail stores. Contact Arya Insulation for product details.",
    keywords: ["gift items display rack", "gift shop display rack", "gift items stand", "gift display shelving"],
  },
  "branded-floor-standing-promotional-display-rack": {
    title: "Branded Floor Standing Promotional Display Rack",
    description:
      "Explore the branded floor standing promotional display rack for highlighting featured products and promotional offers. Contact Arya Insulation for product details.",
    keywords: ["branded floor standing promotional display rack", "promotional display rack", "branded floor display stand", "advertising display stand"],
  },
  "pharmacy-medical-store-racks": {
    title: "Pharmacy & Medical Store Racks | Arya Insulation",
    description:
      "Browse pharmacy & medical store racks for medicines and healthcare products in pharmacies. Explore rack options from Arya Insulation for your store.",
    keywords: ["pharmacy and medical store racks", "pharmacy display racks", "medical store shelving", "medicine display racks"],
  },
  "surgical-items-display-rack": {
    title: "Surgical Items Display Rack | Arya Insulation",
    description:
      "Explore the surgical items display rack for organising surgical supplies in medical stores. Contact Arya Insulation for product details.",
    keywords: ["surgical items display rack", "surgical items rack", "medical supplies display rack", "surgical store shelving"],
  },
  "paint-can-display-rack": {
    title: "Paint Can Display Rack | Arya Insulation",
    description:
      "Explore the paint can display rack for displaying paint cans in hardware shops. Contact Arya Insulation for product details.",
    keywords: ["paint can display rack", "paint can display rack", "paint shop shelving", "paint bucket display stand"],
  },
  "salon-and-hair-care-products-display-rack": {
    title: "Salon & Hair Care Products Display Rack | Arya Insulation",
    description:
      "Explore the salon & hair care products display rack for presenting salon and hair-care products. Contact Arya Insulation for product details.",
    keywords: ["salon & hair care products display rack", "hair care products display rack", "salon product display stand", "hair products shelving"],
  },
  "art-and-craft-supplies-display-rack": {
    title: "Art & Craft Supplies Display Rack | Arya Insulation",
    description:
      "Explore the art & craft supplies display rack for organising art and craft materials in retail stores. Contact Arya Insulation for product details.",
    keywords: ["art & craft supplies display rack", "art supplies display rack", "craft supplies display stand", "art shop shelving"],
  },
  "library-book-rack": {
    title: "Library Book Rack in New Delhi | Arya Insulation",
    description:
      "Explore the library book rack for organising books in libraries and reading spaces. Contact Arya Insulation for product details.",
    keywords: ["library book rack", "library book shelving", "library book storage rack", "library display rack"],
  },
  "socks-display-rack": {
    title: "Socks Display Rack in New Delhi| Arya Insulation",
    description:
      "Explore the socks display rack for displaying socks in clothing and footwear stores. Contact Arya Insulation for product details.",
    keywords: ["socks display rack", "socks display stand", "sock rack for shop", "socks merchandising rack"],
  },
  "pen-display-stand": {
    title: "Pen Display Stand in New Delhi | Arya Insulation",
    description:
      "Explore the pen display stand for presenting pens in stationery shops. Contact Arya Insulation for product details.",
    keywords: ["pen display stand", "pen display stand", "pen holder display rack", "pen shop display stand"],
  },
  "stationery-display-rack": {
    title: "Stationery Display Rack in New Delhi | Arya Insulation",
    description:
      "Explore stationery display racks in New Delhi for neat product presentation and organised retail storage. Contact Arya Insulation for quality display solutions.",
    keywords: ["stationery display rack", "stationery shop display rack", "stationery shelving", "stationery store rack"],
  },
  "hardware-store-display-rack": {
    title: "Hardware Store Display Rack | Arya Insulation",
    description:
      "Explore the hardware store display rack for organising hardware products in retail stores. Contact Arya Insulation for product details.",
    keywords: ["hardware store display rack", "hardware shop display rack", "hardware store shelving", "hardware product rack"],
  },
  "pharmacy-gondola-display-rack": {
    title: "Pharmacy Gondola Display Rack | Arya Insulation",
    description:
      "Explore the pharmacy gondola display rack for displaying medicines and healthcare products in pharmacies. Contact Arya Insulation for product details.",
    keywords: ["pharmacy gondola display rack", "pharmacy gondola rack", "pharmacy display shelving", "medical store gondola rack"],
  },
  "wire-mesh-back-grocery-display-rack": {
    title: "Wire Mesh Back Grocery Display Rack | Arya Insulation",
    description:
      "Explore the wire mesh back grocery display rack for organising groceries and packaged products on shelves. Contact Arya Insulation for product details.",
    keywords: ["wire mesh back grocery display rack", "wire mesh display rack", "wire mesh grocery rack", "wire back supermarket rack"],
  },
  "hardware-paint-tool-display-racks": {
    title: "Hardware, Paint & Tool Display Racks | Arya Insulation",
    description:
      "Browse hardware, paint & tool display racks for tools, paint and hardware products in retail shops. Explore rack options from Arya Insulation for your store.",
    keywords: ["hardware, paint and tool display racks", "hardware store shelving", "paint display racks", "tool display stands"],
  },
  "promotional-countertop-display-stands": {
    title: "Promotional & Countertop Display Stands | Arya Insulation",
    description:
      "Browse promotional & countertop display stands for featured products and point-of-sale promotions. Explore rack options from Arya Insulation for your store.",
    keywords: ["promotional and countertop display stands", "promotional display racks", "countertop display stands", "retail promotional displays"],
  },
  "wall-mounted-slatwall-display-systems": {
    title: "Wall-Mounted Slatwall Systems | Arya Insulation",
    description:
      "Browse wall mounted & slatwall display systems for wall-mounted merchandising and display accessories. Explore rack options from Arya Insulation for your store.",
    keywords: ["wall mounted and slatwall display systems", "slatwall display panels", "wall display racks", "retail wall shelving"],
  },
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seo = seoBySlug[slug];
  if (!seo) return {};
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `${SITE_URL}/${slug}` },
  };
}

export default async function SlugPage({ params }) {
  const { slug } = await params;
  const { product, category } = find(slug);
  if (product) return <ProductDetail product={product} />;
  if (category) return <Category category={category} />;
  notFound();
}
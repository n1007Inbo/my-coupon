import { Store, Coupon } from "../components/CouponCard";
import { getLogoUrl } from "./fallbackData";

export interface RegistryCoupon {
  id: string;
  code: string; // empty string for direct auto-applied deals
  discount: string;
  title: string;
  description: string;
  is_verified: boolean;
  is_auto_applied?: boolean;
  expiry_date?: string;
  affiliate_url?: string;
}

export interface RegistryStore {
  id: number | string;
  name: string;
  slug: string; // Canonical slug
  aliases?: string[]; // All alternate URLs that resolve to this store
  logo?: string;
  website: string;
  affiliate_url: string;
  country?: "US" | "UK" | "DE" | "CA" | "AU" | "GLOBAL";
  description?: string;
  coupons: RegistryCoupon[];
}

/**
 * ============================================================================
 * PROMOREGISTRY OFFICIAL STORE & COUPONS REGISTRY
 * ============================================================================
 * Add or update any brand here. 
 * - Handles canonical slug resolution & aliases automatically.
 * - Guarantees 100% coupon isolation (zero rogue coupons from other stores).
 * - Guarantees 100% affiliate link propagation across all deal buttons.
 */
export const STORE_REGISTRY: RegistryStore[] = [
  {
    id: 99460,
    name: "Desktronic PL",
    slug: "desktronic-pl",
    aliases: ["desktronicpl", "desktronic-poland", "desktronic-kod-rabatowy"],
    website: "https://desktronic.pl/",
    affiliate_url: "https://app.linkscircle.com/track?linkmid=48975857&linkaffid=96610225",
    logo: "/logos/desktronic-pl.png",
    country: "GLOBAL",
    description: "Oficjalne kody rabatowe i promocje Desktronic Polska. Ergonomiczne biurka z elektryczną regulacją wysokości HomePro i HomeOne oraz fotele biurowe z darmową dostawą w Polsce.",
    coupons: [
      {
        id: "dtpl-reg-1",
        code: "DESKDEAL",
        is_auto_applied: false,
        discount: "20% OFF",
        title: "20% Off Kod Rabatowy na Biurka i Fotele Desktronic",
        description: "Zweryfikowany kod rabatowy 20% na biurka regulowane i akcesoria.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=48975857&linkaffid=96610225"
      },
      {
        id: "dtpl-reg-2",
        code: "",
        is_auto_applied: true,
        discount: "600 ZŁ OFF",
        title: "Do 600 zł Rabatu na Zestawy Biurek HomePro i HomeOne",
        description: "Automatyczna zniżka do 600 zł na zestawy biurek elektrycznych.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=48975857&linkaffid=96610225"
      },
      {
        id: "dtpl-reg-3",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% Rabatu na Pierwsze Zamówienie z Newsletterem",
        description: "Odbierz 10% zniżki na pierwsze zamówienie w Desktronic PL.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=48975857&linkaffid=96610225"
      },
      {
        id: "dtpl-reg-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Darmowa Dostawa Kurierem w Całej Polsce",
        description: "Bezpłatna wysyłka kurierska na wszystkie zamówienia w Polsce.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=48975857&linkaffid=96610225"
      }
    ]
  },
  {
    id: 99453,
    name: "BOROUX",
    slug: "boroux",
    aliases: ["boroux-water", "boroux-filters", "boroux-water-filters", "boroux-water-filter", "boroux-us"],
    website: "https://www.boroux.com/",
    affiliate_url: "https://lkmstore.com/g/ndacFQE",
    logo: "/logos/boroux.png",
    country: "US",
    description: "Official BOROUX verified discount codes and promotional offers. Shop premium gravity-fed stainless steel water filtration systems, BOROUX Black replacement elements, and borosilicate glass bottles with exclusive deals and free US shipping.",
        coupons: [
      {
        id: "boroux-holiday-30",
        code: "HOLIDAY25",
        is_auto_applied: false,
        discount: "30% OFF",
        title: "Up to 30% Off BOROUX Foundation Systems & Bundles",
        description: "Save up to 30% on stainless steel gravity water filtration systems.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://lkmstore.com/g/ndacFQE"
      },
      {
        id: "boroux-farmhouse-25",
        code: "FARMHOUSE",
        is_auto_applied: false,
        discount: "25% OFF",
        title: "25% Off Early Black Friday & Holiday Sale",
        description: "Save 25% on BOROUX gravity water filters and accessories.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://lkmstore.com/g/ndacFQE"
      },
      {
        id: "boroux-reg-1",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% Off BOROUX Black Replacement Filter Bundles",
        description: "Instant 20% off multi-pack replacement filter bundles.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://lkmstore.com/g/ndacFQE"
      },
      {
        id: "boroux-reg-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Free US Shipping on Orders Over $50",
        description: "Free delivery on all US orders over $50.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://lkmstore.com/g/ndacFQE"
      }
    ]
  },
  {
    id: 99452,
    name: "SunGoldPower",
    slug: "sungoldpower",
    aliases: ["sun-gold-power", "sungold-power", "sungoldpower-com", "sun-gold-power-us"],
    website: "https://sungoldpower.com/",
    affiliate_url: "https://app.linkscircle.com/track?linkmid=95188867&linkaffid=96610225",
    logo: "/logos/sungoldpower.png",
    country: "US",
    description: "Official SunGoldPower verified promotional deals and discounts. Shop premium hybrid solar inverters, server rack LiFePO4 lithium batteries, off-grid solar kits, and bifacial solar panels with up to 35% off and fast free US shipping.",
    coupons: [
      {
        id: "sgp-reg-1",
        code: "",
        is_auto_applied: true,
        discount: "35% OFF",
        title: "Up to 35% Off Complete Solar Kit Systems",
        description: "Save up to 35% on complete off-grid solar kits.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=95188867&linkaffid=96610225"
      },
      {
        id: "sgp-reg-2",
        code: "",
        is_auto_applied: true,
        discount: "30% OFF",
        title: "30% Off Hybrid Inverters & LiFePO4 Batteries",
        description: "30% off hybrid inverters and LiFePO4 batteries.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=95188867&linkaffid=96610225"
      },
      {
        id: "sgp-reg-3",
        code: "",
        is_auto_applied: true,
        discount: "3% OFF",
        title: "3% Off First Order with Newsletter Sign-Up",
        description: "3% off your first purchase with newsletter sign-up.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=95188867&linkaffid=96610225"
      },
      {
        id: "sgp-reg-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Fast & Free Shipping Across Continental USA",
        description: "Free shipping across continental USA on all orders.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=95188867&linkaffid=96610225"
      }
    ]
  },
  {
    id: 99451,
    name: "Meaco UK",
    slug: "meaco",
    aliases: ["meaco-uk", "meacouk", "meaco-dehumidifiers", "meacodehumidifiers", "meaco-fans", "meaco-discount-code"],
    website: "https://www.meaco.com/",
    affiliate_url: "https://www.meaco.com/",
    logo: "/logos/meaco.png",
    country: "UK",
    description: "Official Meaco UK verified discount voucher codes and deals. Save on Which? Best Buy award-winning low-energy dehumidifiers, whisper-quiet MeacoFans, and HEPA air purifiers with exclusive savings and free UK mainland delivery.",
    coupons: [
      {
        id: "meaco-reg-1",
        code: "MEACO10",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Verified Meaco Discount Code Sitewide",
        description: "Get an instant 10% off your entire order including Which? Best Buy dehumidifiers, MeacoFans, and replacement filters.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://www.meaco.com/"
      },
      {
        id: "meaco-reg-2",
        code: "",
        is_auto_applied: true,
        discount: "30% OFF",
        title: "Up to 30% Off on Meaco Dehumidifiers and Air Care",
        description: "Exclusive limited-time promotional savings of up to 30% on selected MeacoDry dehumidifiers, air purifiers, and cooling accessories.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://www.meaco.com/"
      },
      {
        id: "meaco-reg-3",
        code: "SAVE20",
        is_auto_applied: false,
        discount: "20% OFF",
        title: "20% Off Meaco® Voucher Code - Special Offer",
        description: "Hand-verified voucher code saving 20% on selected air treatment and whisper-quiet cooling units.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://www.meaco.com/"
      },
      {
        id: "meaco-reg-4",
        code: "AIR12",
        is_auto_applied: false,
        discount: "12% OFF",
        title: "12% Off MeacoDry Arete® One Dehumidifiers",
        description: "Save 12% on Which? Best Buy MeacoDry Arete One 10L, 12L, 20L and 25L dual dehumidifiers and air purifiers.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://www.meaco.com/"
      },
      {
        id: "meaco-reg-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Free UK Mainland Delivery on Orders Over £50",
        description: "Enjoy fast, free standard delivery across UK mainland on all orders over £50 automatically applied at checkout.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://www.meaco.com/"
      }
    ]
  },

  {
    id: 99450,
    name: "Waterdrop",
    slug: "waterdrop",
    aliases: ["waterdropfilter", "waterdrop-filter", "waterdrop-filters", "waterdropfilters", "waterdrop-ro", "waterdrop-us"],
    website: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
    affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
    logo: "/logos/waterdrop.png",
    country: "US",
    description: "Official Waterdrop verified coupon & discount portal. Shop NSF-certified tankless reverse osmosis systems (G3P800, G2, X12), countertop dispensers, and genuine replacement water filters with exclusive savings.",
    coupons: [
      {
        id: "waterdrop-deal-1",
        code: "WD10",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% off verified promo code sitewide",
        description: "Apply verified promo code WD10 at checkout to save 10% on all Waterdrop reverse osmosis water filter systems and replacements.",
        affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "waterdrop-deal-2",
        code: "WD15",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off discount code on eligible RO filtration systems",
        description: "Use coupon code WD15 for an exclusive 15% discount on select under-sink filtration systems and filter bundles.",
        affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "waterdrop-deal-3",
        code: "SAVE70",
        is_auto_applied: false,
        discount: "$70 OFF",
        title: "$70 off flagship reverse osmosis systems (G3P800, X12)",
        description: "Save $70 on premium tankless reverse osmosis water purifiers using verified coupon code SAVE70.",
        affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "waterdrop-deal-4",
        code: "FREESHIP",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US shipping on all orders",
        description: "Free standard ground delivery across the United States. Automatically applied at checkout.",
        affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "waterdrop-deal-5",
        code: "HERO15",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off community hero discount (Military, Healthcare & Students)",
        description: "Special 15% discount verified via VerifyPass for active military, medical professionals, first responders, and students.",
        affiliate_url: "https://www.waterdropfilter.com/?ref=aynlalsd&utm_medium=affiliate&utm_source=goaffpro",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },
  // SILVER CROSS (British Luxury Strollers & Nursery Gear)
  {
    id: 41543958,
    name: "Archers Sleepcentre",
    slug: "archers-sleepcentre",
    aliases: [
      "archerssleepcentre",
      "archers-sleep-centre",
      "archers-sleepcentre-uk",
      "archers-beds"
    ],
    website: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225",
    affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225",
    logo: "/logos/archers-sleepcentre.png",
    country: "UK",
    description: "Archers Sleepcentre is one of the UK's leading independent bed, mattress, and bedroom furniture specialists offering luxury sleep brands at direct prices.",
    coupons: [
      {
        id: "archers-pr-save5",
        code: "SAVE5",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Sitewide with Archers Sleepcentre Discount Code",
        description: "Enter verified discount code SAVE5 in your basket to enjoy 10% off sitewide on beds, mattresses, and bedroom furniture.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225"
      },
      {
        id: "archers-pr-1",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 50% OFF",
        title: "Seasonal Bed & Mattress Sale — Save Up to 50%",
        description: "Save up to 50% on luxury pocket sprung mattresses, divan beds, ottoman storage beds, and bedroom furniture. Applied automatically — no code required.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225"
      },
      {
        id: "archers-pr-2",
        code: "",
        is_auto_applied: true,
        discount: "NEXT DAY",
        title: "Free & Next Day UK Delivery on Selected Beds & Mattresses",
        description: "Enjoy fast next-day UK delivery options on in-stock mattresses, bed frames, and bedroom furniture sets.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225"
      },
      {
        id: "archers-pr-3",
        code: "",
        is_auto_applied: true,
        discount: "CLEARANCE",
        title: "Huge Discounts in the Archers Sleepcentre Outlet & Clearance",
        description: "Shop end-of-line luxury bed frames, headboards, and brand-name mattresses at heavily reduced clearance prices.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225"
      },
      {
        id: "archers-pr-4",
        code: "",
        is_auto_applied: true,
        discount: "0% FINANCE",
        title: "Interest-Free Finance Available on Eligible Bed & Mattress Orders",
        description: "Spread the cost of your new bed or luxury mattress with flexible 0% APR finance options at checkout.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=41543958&linkaffid=96610225"
      }
    ]
  },
  {
    id: 76720045,
    name: "Vessi",
    slug: "vessi",
    aliases: [
      "vessi-shoes",
      "vessishoes",
      "vessi-footwear",
      "vessi-us",
      "vessi-waterproof"
    ],
    website: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225",
    affiliate_url: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225",
    logo: "/logos/vessi.png",
    country: "US",
    description: "Official Vessi verified deals portal. Discover 100% waterproof knit sneakers, lightweight city shoes, stormproof boots, and travel slip-ons built for all-weather comfort.",
    coupons: [
      {
        id: "vessi-pr-1",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 30% OFF",
        title: "Save Up to 30% on 100% Waterproof Sneakers & Boots",
        description: "Activate instant seasonal savings of up to 30% on Everyday Classic, Weekend, Storm Burst, and Soho waterproof footwear. Applied automatically — no code needed.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225"
      },
      {
        id: "vessi-pr-2",
        code: "",
        is_auto_applied: true,
        discount: "$20 OFF",
        title: "$20 Off Orders Over $100 Direct Store Deal",
        description: "Get an instant $20 discount on qualifying waterproof shoe orders over $100. No coupon code required.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225"
      },
      {
        id: "vessi-pr-3",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% Off Student, Teacher & Healthcare Discount",
        description: "Verified 20% off savings for students, educators, and healthcare professionals via official verification.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225"
      },
      {
        id: "vessi-pr-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free US Shipping on All Orders Over $80",
        description: "Automatic free standard US shipping on all waterproof sneaker, boot, and accessory orders over $80.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=76720045&linkaffid=96610225"
      }
    ]
  },
  {
    id: 91515237,
    name: "Silver Cross",
    slug: "silvercross",
    aliases: [
      "silver-cross",
      "silvercrossus",
      "silver-cross-us",
      "silvercross-us",
      "silvercross-baby"
    ],
    website: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225",
    affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225",
    logo: "/logos/silvercross.png",
    country: "US",
    description: "Silver Cross is the iconic British luxury nursery brand producing award-winning strollers, prams, car seats, and baby gear since 1877.",
    coupons: [
      {
        id: "sc-pr-1",
        code: "",
        is_auto_applied: true,
        discount: "15%–20% OFF",
        title: "Save 15% to 20% on Luxury Strollers, Prams & Travel Cribs",
        description: "Activate instant 15%–20% Black Friday savings on Wave 3 prams, Reef 2 strollers, and Slumber travel cribs. Applied automatically — no promo code needed.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225"
      },
      {
        id: "sc-pr-2",
        code: "",
        is_auto_applied: true,
        discount: "UP TO $150 OFF",
        title: "Save Up to $150 on Stroller & Bassinet Bundles",
        description: "Get instant price drops on Wave 3, Reef 2, and Dune convertible luxury stroller bundles. No promo code required.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225"
      },
      {
        id: "sc-pr-3",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free US Tracked Ground Shipping on Orders $100+",
        description: "Enjoy 100% free standard ground shipping across the contiguous United States on all strollers, car seats, and accessories.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225"
      },
      {
        id: "sc-pr-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE ACCESSORY",
        title: "Complimentary Rain Covers & Cup Holders Included",
        description: "Select Silver Cross premium stroller packages come bundled with complimentary tailored rain covers and cup holder accessories.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225"
      },
      {
        id: "sc-pr-5",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 40% OFF",
        title: "Up to 40% Off Seasonal Clearance & Accessories",
        description: "Save up to 40% on select changing bags, footmuffs, car seat adapters, and travel stroller accessories.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://app.linkscircle.com/track?linkmid=91515237&linkaffid=96610225"
      }
    ]
  },

  // KING OF CHRISTMAS (Artificial Christmas Trees, Flocked Trees & Holiday Decor)
  {
    id: 88991,
    name: "King of Christmas",
    slug: "king-of-christmas",
    aliases: [
      "kingofchristmas",
      "king-of-christmas-us",
      "kingofchristmas-us",
      "king-christmas",
      "kingofchristmas-com",
      "king-of-christmas-trees"
    ],
    website: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987",
    affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987",
    logo: "/logos/king-of-christmas.png",
    country: "US",
    description: "King of Christmas is the premier destination for realistic artificial Christmas trees, flocked trees, pre-lit Christmas trees, holiday wreaths, garlands, and Christmas accessories.",
    coupons: [
      {
        id: "koc-code-king100",
        code: "KING100",
        is_auto_applied: false,
        discount: "$100 OFF",
        title: "$100 Off Orders Over $2,199 at Checkout",
        description: "Apply official coupon code KING100 at checkout to instantly deduct $100 on qualifying King of Christmas orders over $2,199.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-code-king75",
        code: "KING75",
        is_auto_applied: false,
        discount: "$75 OFF",
        title: "$75 Off Orders Over $1,699 with Promo Code",
        description: "Take $75 off high-end flocked, pre-lit fir, and Noble Christmas tree orders totaling $1,699 or more using verified code KING75.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-code-king50",
        code: "KING50",
        is_auto_applied: false,
        discount: "$50 OFF",
        title: "$50 Off Orders Over $1,149 Discount Code",
        description: "Redeem verified discount code KING50 at checkout to deduct $50 on King of Christmas purchases of $1,149 or more.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-code-king35",
        code: "KING35",
        is_auto_applied: false,
        discount: "$35 OFF",
        title: "$35 Off Orders Over $799 Promo Code",
        description: "Use official promo code KING35 during checkout to receive $35 off your total tree and holiday decor order over $799.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-code-king25",
        code: "KING25",
        is_auto_applied: false,
        discount: "$25 OFF",
        title: "$25 Off Orders Over $549 Discount Code",
        description: "Enjoy $25 off bestselling 6ft to 8ft artificial Christmas trees and pre-lit greenery over $549 with code KING25.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-code-king15",
        code: "KING15",
        is_auto_applied: false,
        discount: "$15 OFF",
        title: "$15 Off Orders Over $349 at King of Christmas",
        description: "Enter promo code KING15 at checkout to get $15 off your tree or holiday decor purchase of $349 or more.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-deal-sale50",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 50% OFF",
        title: "Up to 50% Off Early Holiday Christmas Tree Sale",
        description: "Get massive early season discounts of up to 50% off select best-selling pre-lit and unlit artificial Christmas trees. No code needed.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-deal-freeship",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free Standard Ground Shipping on All Contiguous US Orders",
        description: "Enjoy 100% free standard ground shipping across the contiguous United States on all artificial trees, garlands, and ornaments.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      },
      {
        id: "koc-deal-bundle",
        code: "",
        is_auto_applied: true,
        discount: "FREE ACCESSORIES",
        title: "Free Storage Bag, Tree Stand & Protective Gloves Included",
        description: "Every King of Christmas tree comes bundled with a heavy-duty steel tree stand, storage bag, and shaping gloves at no extra charge.",
        is_verified: true,
        expiry_date: "2026-12-31",
        affiliate_url: "https://redirect.partner.fatcoupon.com/go?cid=575&pid=579&url=https%3A%2F%2Fkingofchristmas.com&mid=20987"
      }
    ]
  },

  // DUBBY ENERGY (Clean Gaming & Nootropic Energy Drinks)
  {
    id: 740,
    name: "DUBBY Energy",
    slug: "dubby",
    aliases: ["dubby-energy", "dubby-gg", "dubbyenergy", "dubby-us"],
    website: "https://www.dubby.gg/discount/METHEWDIPPY?ref=izfstirm",
    affiliate_url: "https://www.dubby.gg/discount/METHEWDIPPY?ref=izfstirm",
    logo: "/logos/dubby.png",
    country: "US",
    description: "DUBBY is a clean energy drink formulated for gamers, students, and athletes. Zero sugar, zero calories, and powered by patented NeuroFactor with zero jitters and zero crash.",
    coupons: [
      {
        id: "dubby-code-1",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off All DUBBY Energy Tubs, Shakers & Starter Packs",
        description: "Apply verified partner code METHEWDIPPY at checkout to receive 10% instant discount across all DUBBY energy and focus products.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dubby-code-2",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Sugar-Free Nootropic Focus & Energy Drinks",
        description: "Save 10% on clean energy formula tubs powered by NeuroFactor with coupon code METHEWDIPPY.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dubby-code-3",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Shaker Cups, Samplers & Merch Bundles",
        description: "Get 10% instant discount on limited edition shaker bottles, apparel, and variety starter packs with code METHEWDIPPY.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dubby-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Free US Shipping on Qualifying Domestic Orders Over $50",
        description: "Enjoy free standard shipping on all qualifying energy powder and shaker tub orders shipped within the US.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // PRO SUPPORT ACCESSORIES (Trading Card Supplies & Top Loaders)
  {
    id: 735,
    name: "Pro Support Accessories",
    slug: "pro-support-accessories",
    aliases: ["pro-support-accessories-us", "prosupportaccessories", "pro-support", "prosupport"],
    website: "https://prosupportaccessories.com?sca_ref=12634999.7LhT9kZrKZ",
    affiliate_url: "https://prosupportaccessories.com?sca_ref=12634999.7LhT9kZrKZ",
    logo: "/logos/pro-support-accessories.png",
    country: "US",
    description: "Pro Support Accessories manufactures premium standard trading card top loaders, perfect fit inner sleeves, magnetic slabs, and protective storage solutions for TCG and sports card collectors.",
    coupons: [
      {
        id: "prosupport-code-1",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off All Standard Top Loaders & Card Sleeves",
        description: "Apply official discount code METHEWDIPPY at checkout to save 10% on rigid PVC top loaders and clear sleeves. Verified active today.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "prosupport-code-2",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Magnetic Card Holders & Graded Slab Cases",
        description: "Save 10% on magnetic one-touch cases and graded card slab protection with verified partner code METHEWDIPPY.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "prosupport-code-3",
        code: "METHEWDIPPY",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% Off Perfect Fit Inner Sleeves & TCG Team Bags",
        description: "Get 10% instant discount on double-sleeving perfect fit packs and resealable team bags with code METHEWDIPPY.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "prosupport-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Free Fast Shipping on Qualifying Wholesale & Bulk Cases",
        description: "Receive free carbon-neutral shipping on qualifying bulk top loader cases and collector accessory packages.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 1. TRANSPARENT LABS (US Market)
  {
    id: 601,
    name: "Transparent Labs",
    slug: "transparent-labs",
    aliases: ["transparent-labs-us"],
    logo: "/logos/transparent-labs.png",
    website: "https://vert.si/g693JE",
    affiliate_url: "https://vert.si/g693JE",
    country: "US",
    description: "100% transparent sports nutrition, clean pre-workouts, and premium protein powders.",
    coupons: [
      {
        id: "tl-deal-1",
        code: "WELCOME10",
        discount: "10% OFF",
        title: "10% off promo code sitewide",
        description: "Save 10% on pre-workout, whey protein isolate, and creatine with code WELCOME10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tl-deal-2",
        code: "TL10",
        discount: "10% OFF",
        title: "10% off 100% grass-fed whey protein isolate & creatine HMB",
        description: "Get 10% off clean grass-fed whey isolate and creatine supplements with code TL10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tl-deal-3",
        code: "SUBSCRIBE15",
        discount: "15% OFF",
        title: "15% off subscription orders + free gifts",
        description: "Get 15% recurring savings on all supplement subscriptions with code SUBSCRIBE15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tl-deal-4",
        code: "APP10",
        discount: "10% OFF",
        title: "10% off your entire first mobile app order",
        description: "Save 10% when ordering via the official Transparent Labs app with code APP10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tl-deal-5",
        code: "SAVE10",
        discount: "10% OFF",
        title: "10% off bulk pre-workout, BULK black & LEAN",
        description: "Save 10% on best-selling BULK Pre-Workout and LEAN thermogenic with code SAVE10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tl-deal-6",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free standard shipping on orders over $99",
        description: "Enjoy 100% free tracked delivery across the United States on orders over $99.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 2. GARTEN UND FREIZEIT (Germany / EU Market)
  {
    id: 602,
    name: "Garten und Freizeit",
    slug: "garten-und-freizeit",
    aliases: ["garten-und-freizeit-de"],
    logo: "/logos/garten-und-freizeit.png",
    website: "https://litl.si/5p50u",
    affiliate_url: "https://litl.si/5p50u",
    country: "DE",
    description: "Exklusive Gartenmöbel, Loungemöbel, Sonnenschirme und Premium Grills in Deutschland.",
    coupons: [
      {
        id: "guf-deal-1",
        code: "",
        discount: "BIS ZU 60%",
        title: "Bis zu 60% Rabatt auf Gartenmöbel & Loungesets",
        description: "Exklusive Rabatte auf Premium Gartenmöbel und Esstischgruppen im Sommersale.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "guf-deal-2",
        code: "",
        discount: "50€ RABATT",
        title: "50€ Sofort-Rabatt auf ausgewählte Terrassenmöbel",
        description: "Sparen Sie 50€ direkt im Warenkorb bei qualifizierten Marken-Gartenmöbeln.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "guf-deal-3",
        code: "",
        discount: "GRATIS VERSAND",
        title: "Kostenloser Speditionsversand ab 500€ Bestellwert",
        description: "Kostenfreie und versicherte Lieferung direkt in Ihren Garten innerhalb Deutschlands.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "guf-deal-4",
        code: "",
        discount: "40% RABATT",
        title: "Bis zu 40% Rabatt auf Gasgrills & Grillzubehör",
        description: "Top-Angebote auf Premium Gasgrills, Holzkohlegrills und Outdoor-Küchen.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "guf-deal-5",
        code: "",
        discount: "20% RABATT",
        title: "20% Rabatt auf Ampelschirme & Sonnenschutz",
        description: "Hochwertige Sonnenschirme, Pavillons und Zubehör mit 20% Direktabzug.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 3. DREAMCLOUD (United Kingdom Market)
  {
    id: 603,
    name: "DreamCloud",
    slug: "dreamcloud",
    aliases: ["dreamcloud-uk", "dreamcloud-us"],
    logo: "/logos/dreamcloud.png",
    website: "https://vert.si/dJUkDu",
    affiliate_url: "https://vert.si/dJUkDu",
    country: "UK",
    description: "Luxury hybrid memory foam mattresses with 365-night trial and lifetime warranty.",
    coupons: [
      {
        id: "dc-deal-1",
        code: "VIPONLY",
        discount: "15% OFF",
        title: "15% off luxury hybrid mattress coupon code",
        description: "Save an extra 15% on DreamCloud Luxury Hybrid mattresses with verified code VIPONLY.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dc-deal-2",
        code: "BLUELIGHT",
        discount: "10% OFF",
        title: "10% off sitewide discount code",
        description: "Get 10% off your entire mattress & bedding order with code BLUELIGHT at checkout.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dc-deal-3",
        code: "",
        discount: "UP TO 50%",
        title: "Up to 50% off mattress & luxury bedding bundles",
        description: "Save up to 50% when bundling luxury pillows, sheets, and mattress protectors.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dc-deal-4",
        code: "",
        discount: "40% OFF",
        title: "40% off DreamCloud Luxury Hybrid Mattress",
        description: "Get 40% instant reduction on all mattress sizes including Single, Double, King & Super King.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dc-deal-5",
        code: "",
        discount: "FREE DELIVERY",
        title: "Free premium delivery + 365-night home trial",
        description: "Enjoy 100% free delivery across the UK, 365-night sleep trial, and a lifetime warranty.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 4. QIDI US (United States)
  {
    id: 620,
    name: "QIDI US",
    slug: "qidi-us",
    aliases: ["qidi-tech", "qidi-tech-us"],
    logo: "/logos/qidi.png",
    website: "https://us.qidi3d.com/?sca_ref=10216933.GBxI9fhaM2YhHIe",
    affiliate_url: "https://us.qidi3d.com/?sca_ref=10216933.GBxI9fhaM2YhHIe",
    country: "US",
    description: "Official QIDI high-speed CoreXY 3D printers (Q1 Pro, Plus4, Max4), high-temp hotends, and engineering filaments in the US.",
    coupons: [
      {
        id: "qidi-us-1",
        code: "50FOR800",
        discount: "$50 OFF",
        title: "$50 off discount code on orders over $800",
        description: "Save $50 on high-end CoreXY 3D printers (Max4, Plus5 & multi-color bundles) with code 50FOR800.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-2",
        code: "40FOR700",
        discount: "$40 OFF",
        title: "$40 off promo code on purchases over $700",
        description: "Get $40 instant savings on QIDI Plus4 and high-speed industrial printers with code 40FOR700.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-3",
        code: "30FOR500",
        discount: "$30 OFF",
        title: "$30 off coupon code - orders over $500",
        description: "Save $30 on QIDI Q2, Q2C, and enclosed CoreXY printer orders over $500 with code 30FOR500.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-4",
        code: "HIGH5",
        discount: "5% OFF",
        title: "5% off official newsletter coupon code (verified working)",
        description: "Save 5% on all 3D printers, high-temp hotends, and accessories with verified code HIGH5.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-5",
        code: "SH5",
        discount: "5% OFF",
        title: "5% off first order instant discount code sitewide",
        description: "Apply 5% instant discount across all 3D printers, filament rolls, and drying boxes with code SH5.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-6",
        code: "",
        discount: "UP TO 55%",
        title: "Up to 55% off Back to School Sale on CoreXY 3D printers",
        description: "Save up to 55% on enclosed high-speed industrial 3D printers and high-temp filament packages.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-7",
        code: "",
        discount: "$14.99 DEAL",
        title: "$14.99 basic filament mystery box clearance deal",
        description: "Get high-speed PLA/PETG filament mystery spools starting at only $14.99 while supplies last.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-us-8",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free tracked US local warehouse shipping on orders over $39.99",
        description: "Enjoy 100% free tracked US doorstep delivery with 1-year official warranty on all 3D printer orders.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 5. QIDI DE (Germany / EU)
    {
    id: 621,
    name: "Evolution Power Tools",
    slug: "evolution-power-tools",
    aliases: ["evolution-tools", "evolutionpowertools", "evolution-power-tools-us", "evolution"],
    logo: "/logos/evolution-power-tools.png",
    website: "https://store.evolutionpowertools.com/?ref=METHEWDIPPY",
    affiliate_url: "https://store.evolutionpowertools.com/?ref=METHEWDIPPY",
    country: "US",
    description: "Industry-leading multi-material cutting technology, chop saws, magnetic drills, table saws, and tungsten carbide-tipped blades for steel, wood, and aluminum.",
    coupons: [
      {
        id: "evo-deal-1",
        code: "METHEWDIPPY5",
        discount: "5% OFF",
        title: "5% Off Sitewide on Multi-Material Saws & Power Tools",
        description: "5% off all chop saws, miter saws, and blades.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://store.evolutionpowertools.com/?ref=METHEWDIPPY"
      },
      {
        id: "evo-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free Fast Shipping Across Continental USA",
        description: "Free standard shipping on all qualifying US orders.",
        is_verified: true,
        expiry_date: "Dec 31, 2026",
        affiliate_url: "https://store.evolutionpowertools.com/?ref=METHEWDIPPY"
      }
    ]
  },
  // 6. QIDI UK (United Kingdom)
  {
    id: 622,
    name: "QIDI UK",
    slug: "qidi-uk",
    logo: "/logos/qidi.png",
    website: "https://qidi3d-uk.myshopify.com?sca_ref=12082424.7VZOgmHzi7mV",
    affiliate_url: "https://qidi3d-uk.myshopify.com?sca_ref=12082424.7VZOgmHzi7mV",
    country: "UK",
    description: "Official QIDI high-speed CoreXY 3D printers and carbon-fiber materials in the UK.",
    coupons: [
      {
        id: "qidi-uk-1",
        code: "HIGH5",
        discount: "20% OFF",
        title: "20% off discount code sitewide",
        description: "Get 20% off sitewide at QIDI UK with verified promo code HIGH5.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-uk-2",
        code: "35FOR500",
        discount: "£35 OFF",
        title: "£35 off code - order over £500",
        description: "Save £35 on 3D printer orders over £500 with code 35FOR500.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-uk-3",
        code: "25FOR400",
        discount: "£25 OFF",
        title: "£25 off code - spend over £400",
        description: "Save £25 on 3D printers and parts with verified code 25FOR400.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-uk-4",
        code: "",
        discount: "50% OFF",
        title: "50% off on 3d printers & accessories",
        description: "Save up to 50% on high-speed CoreXY 3D printers and filaments in the UK.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-uk-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free tracked UK delivery",
        description: "Enjoy 100% free tracked delivery across the UK on all printer orders.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 7. QIDI CA (Canada)
  {
    id: 623,
    name: "QIDI CA",
    slug: "qidi-ca",
    logo: "/logos/qidi.png",
    website: "https://qidi3d-ca.myshopify.com?sca_ref=12082426.lb4pfrcPLtarI",
    affiliate_url: "https://qidi3d-ca.myshopify.com?sca_ref=12082426.lb4pfrcPLtarI",
    country: "CA",
    description: "Official QIDI 3D printers and technical support for Canada.",
    coupons: [
      {
        id: "qidi-ca-1",
        code: "PRINT10-CA",
        discount: "10% OFF",
        title: "10% off discount code sitewide",
        description: "Get 10% off sitewide across Canada with code PRINT10-CA.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-ca-2",
        code: "50FOR800",
        discount: "$50 OFF",
        title: "$50 off code - purchase over $800 CAD",
        description: "Save $50 on orders over $800 with verified code 50FOR800.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-ca-3",
        code: "40FOR700",
        discount: "$40 OFF",
        title: "$40 off code - order over $700 CAD",
        description: "Get $40 off CoreXY 3D printers with code 40FOR700 in Canada.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-ca-4",
        code: "",
        discount: "55% OFF",
        title: "55% off on 3d printers & weekly deals",
        description: "Save up to 55% on 3D printers and filaments across Canada.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-ca-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free shipping across Canada",
        description: "Enjoy 100% free tracked delivery across all Canadian provinces.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 8. QIDI AU (Australia)
  {
    id: 624,
    name: "QIDI AU",
    slug: "qidi-au",
    logo: "/logos/qidi.png",
    website: "https://qiditech3d-au.myshopify.com?sca_ref=12082425.u0nAUHxvoBprsex",
    affiliate_url: "https://qiditech3d-au.myshopify.com?sca_ref=12082425.u0nAUHxvoBprsex",
    country: "AU",
    description: "Official QIDI 3D printers, direct warranty, and accessories in Australia.",
    coupons: [
      {
        id: "qidi-au-1",
        code: "PRINT10-CA",
        discount: "10% OFF",
        title: "10% off coupon code",
        description: "Get 10% off your entire 3D printer purchase with code PRINT10-CA in Australia.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-au-2",
        code: "100FOR1600",
        discount: "$100 OFF",
        title: "$100 off promo - purchase over $1600 AUD",
        description: "Get $100 instant discount on orders over $1600 with code 100FOR1600.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-au-3",
        code: "35FOR700",
        discount: "$35 OFF",
        title: "$35 off code - order over $700 AUD",
        description: "Save $35 on 3D printers and accessories with code 35FOR700.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-au-4",
        code: "",
        discount: "45% OFF",
        title: "45% off on 3d printers & accessories",
        description: "Save up to 45% on high-speed industrial 3D printers in Australia.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "qidi-au-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free shipping across Australia",
        description: "Enjoy 100% free tracked delivery across Australia on all printer models.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 9. MELLOW SLEEP (100% Auto-Applied Affiliate Deals)
  {
    id: 630,
    name: "Mellow Sleep",
    slug: "mellow-sleep",
    aliases: ["mellow"],
    logo: "/logos/mellow-sleep.svg",
    website: "https://mellowsleep.com/RICHARD1",
    affiliate_url: "https://mellowsleep.com/RICHARD1",
    country: "US",
    description: "Affordable luxury memory foam mattresses, modern solid wood bed frames, and sleep accessories.",
    coupons: [
      {
        id: "mellow-deal-1",
        code: "",
        discount: "15% OFF",
        title: "15% off discount sitewide (auto-applied at checkout)",
        description: "Click to activate 15% instant discount on mattresses, toppers, and bed frames automatically at checkout.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "mellow-deal-2",
        code: "",
        discount: "15% OFF",
        title: "15% off memory foam mattresses & cooling toppers",
        description: "Enjoy 15% off premium cooling memory foam mattresses. Discount applied automatically via link.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "mellow-deal-3",
        code: "",
        discount: "UP TO $100",
        title: "Up to $100 off solid wood bed frames & platform bases",
        description: "Get up to $100 instant savings on modern upholstered and solid wood bed frames.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "mellow-deal-4",
        code: "",
        discount: "10% OFF",
        title: "10% off your entire first sleep order",
        description: "Activate 10% new customer discount automatically applied to your cart.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "mellow-deal-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free nationwide shipping + 100-night risk-free trial",
        description: "Enjoy 100% free doorstep delivery across the US and a 100-night trial with free returns.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 10. COMFRT CLOTHING (Weighted Anxiety Relief Hoodies)
  {
    id: 631,
    name: "Comfrt",
    slug: "comfrt",
    aliases: ["comfrt-clothing"],
    logo: "/logos/comfrt.png",
    website: "https://comfrt.com",
    affiliate_url: "https://comfrt.com",
    country: "US",
    description: "The original anxiety relief weighted hoodies, premium oversized sweatpants, and lounge sets.",
    coupons: [
      {
        id: "comfrt-deal-1",
        code: "WELCOME15",
        discount: "15% OFF",
        title: "15% off weighted hoodies coupon code",
        description: "Save 15% on original anxiety relief weighted hoodies and sweatpants with code WELCOME15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "comfrt-deal-2",
        code: "SAVE10",
        discount: "10% OFF",
        title: "10% off discount code sitewide",
        description: "Apply 10% instant discount across all oversized hoodies, sweatpants, and lounge sets with code SAVE10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "comfrt-deal-3",
        code: "COMFRT20",
        discount: "20% OFF",
        title: "20% off lounge sets & sweatpants bundle",
        description: "Save 20% when bundling any 2 weighted hoodies or lounge pants with code COMFRT20.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "comfrt-deal-4",
        code: "",
        discount: "UP TO 30%",
        title: "Up to 30% off anxiety relief weighted collection",
        description: "Save up to 30% on best-selling weighted hoodies engineered for calming anxiety.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "comfrt-deal-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free tracked shipping on orders over $75",
        description: "Enjoy 100% free tracked shipping across the United States on all apparel orders over $75.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 11. DC HOUSE (LiFePO4 Lithium Batteries & Solar Power)
  {
    id: 632,
    name: "DC House",
    slug: "dc-house",
    aliases: ["dc-house-us", "dchouse-us", "dchouse", "dc-house-power", "dc-house-solar-us"],
    logo: "/logos/dc-house.png",
    website: "https://www.dchousepower.com/?ref=ikafrwml",
    affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
    country: "US",
    description: "High-performance LiFePO4 lithium batteries, off-grid solar kits, inverters, and trolling motor battery solutions.",
    coupons: [
      {
        id: "dchouse-deal-1",
        code: "METHEWDIPPY",
        discount: "5% OFF",
        title: "5% off promo code sitewide (verified working)",
        description: "Save 5% on all 12V 100Ah LiFePO4 lithium batteries, solar panels, and inverters with code METHEWDIPPY.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dchouse-deal-2",
        code: "METHEWDIPPY",
        discount: "5% OFF",
        title: "5% off 12V 100Ah / 24V deep-cycle trolling motor & RV batteries",
        description: "Get 5% instant discount on deep-cycle lithium marine and RV batteries with verified code METHEWDIPPY.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dchouse-deal-3",
        code: "METHEWDIPPY",
        discount: "5% OFF",
        title: "5% off off-grid solar panels, inverters & charge controllers",
        description: "Apply 5% discount on complete off-grid solar power systems with code METHEWDIPPY.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dchouse-deal-4",
        code: "METHEWDIPPY",
        discount: "EXTRA 5% OFF",
        title: "Extra 5% off large capacity battery bank orders",
        description: "Stack an extra 5% savings on all high-capacity lithium battery bank orders using code METHEWDIPPY.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dchouse-deal-5",
        code: "",
        discount: "UP TO 35%",
        title: "Up to 35% off weekly flash sales on LiFePO4 power systems",
        description: "Save up to 35% on lightweight waterproof trolling motor and RV marine lithium batteries.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dchouse-deal-6",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free tracked US doorstep delivery on all battery orders",
        description: "Enjoy 100% free tracked US doorstep delivery with 10-year warranty on all DC House power systems.",
        affiliate_url: "https://www.dchousepower.com/?ref=ikafrwml",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 12. IM8 HEALTH (David Beckham Daily Ultimate Longevity & Nutrition)
  {
    id: 633,
    name: "IM8 Health",
    slug: "im8health",
    aliases: ["im8-health", "im8", "im8health-us", "im8-health-us"],
    logo: "/logos/im8health.png",
    website: "https://www.im8health.com/PERK",
    affiliate_url: "https://www.im8health.com/PERK",
    country: "US",
    description: "Daily all-in-one ultimate longevity nutrition and essential multivitamin powder founded by David Beckham.",
    coupons: [
      {
        id: "im8-deal-perk",
        code: "PERK",
        is_auto_applied: true,
        discount: "45% OFF",
        title: "Up to 45% Off Daily Longevity Drinks & Core Bundles",
        description: "Save up to 45% on Daily Ultimate Essentials and Longevity nutrition packs.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "im8-deal-1",
        code: "PERK",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off verified partner discount code (code: PERK)",
        description: "Save 20% on Daily Ultimate Essentials and Longevity supplements with verified code PERK.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "im8-deal-2",
        code: "PERK",
        is_auto_applied: true,
        discount: "30% OFF",
        title: "30% off Welcome Kit + 5 free travel sachets + shaker cup",
        description: "Get 30% discount on the complete IM8 Welcome Starter Kit with exclusive code PERK.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "im8-deal-3",
        code: "PERK",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "15% off first order discount code on all longevity powders",
        description: "Apply 15% instant discount across all single and multi-pack nutrition orders with code PERK.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "im8-deal-4",
        code: "PERK",
        is_auto_applied: true,
        discount: "30% OFF",
        title: "30% off Daily Ultimate Essentials Pro 90-day subscription",
        description: "Unlock 30% recurring savings on the 90-day supply bundle using code PERK.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "im8-deal-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free tracked US delivery on all subscription orders",
        description: "Enjoy 100% free tracked shipping across the United States on all daily longevity subscription packs.",
        affiliate_url: "https://www.im8health.com/PERK",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },
  // 13. FILTER BABY (US Market - Dermatologist-Approved Skincare Water Filter)
  {
    id: 613,
    name: "Filter Baby",
    slug: "filter-baby",
    aliases: ["filter-baby-coupons", "filterbaby", "filter-baby-us"],
    logo: "/logos/filter-baby.png",
    website: "https://filterbaby.com/discount/FILTER15?ref=promoregistry",
    affiliate_url: "https://filterbaby.com/discount/FILTER15?ref=promoregistry",
    country: "US",
    description: "Clinically tested, dermatologist-approved faucet water filters designed to eliminate harsh tap water contaminants and promote clear, glowing skin.",
    coupons: [
      {
        id: "fb-deal-1",
        code: "FILTER15",
        discount: "15% OFF",
        title: "15% off sitewide on all faucet filters & refills",
        description: "Save 15% on the genuine Filterbaby 2.0 skincare water filter and replacements with code FILTER15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "fb-deal-2",
        code: "GLOW20",
        discount: "20% OFF",
        title: "20% off annual filter replacement subscriptions",
        description: "Get 20% off yearly PRO refill subscriptions for continuous contaminant-free, skin-clearing water.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "fb-deal-3",
        code: "BUNDLE30",
        discount: "30% OFF",
        title: "Up to 30% off starter bundles & faucet adapters",
        description: "Save up to 30% when ordering the Filterbaby Deluxe bundle complete with multi-fit universal adapters.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "fb-deal-4",
        code: "WELCOME10",
        discount: "10% OFF",
        title: "10% off your first purchase sitewide",
        description: "Enjoy 10% off your entire first order of clinically proven skincare tap water filters with code WELCOME10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "fb-deal-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free US tracked shipping & 60-day money-back trial",
        description: "Enjoy 100% free tracked delivery across the United States plus a risk-free 60-day money back guarantee.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 14. TENWAYS (Global / US / EU - Premium City Electric Bikes)
  {
    id: 614,
    name: "Tenways",
    slug: "tenways",
    aliases: ["tenways-ebikes", "tenways-us", "tenways-uk", "tenways-nl", "tenways-coupons"],
    logo: "/logos/tenways.png",
    website: "https://www.tenways.com/?ref=promoregistry",
    affiliate_url: "https://www.tenways.com/?ref=promoregistry",
    country: "US",
    description: "Premium lightweight electric bikes engineered for effortless urban commuting with silent belt drives, smart torque sensors, and sleek battery integration.",
    coupons: [
      {
        id: "tw-deal-1",
        code: "TENWAYS100",
        discount: "$100 OFF",
        title: "$100 off any adult city e-bike",
        description: "Save $100 on CGO600 Pro, CGO800S, AGO X, and AGO T smart e-bikes with code TENWAYS100.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tw-deal-2",
        code: "RIDEPRO",
        discount: "$150 OFF",
        title: "$150 off CGO600 Pro lightweight urban commuter",
        description: "Get $150 instant savings on the ultra-lightweight CGO600 Pro city commuter with code RIDEPRO.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tw-deal-3",
        code: "GEAR50",
        discount: "$50 OFF",
        title: "$50 off official accessories with any bike order",
        description: "Save $50 on mudguards, pannier bags, helmets, and kickstands with code GEAR50.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tw-deal-4",
        code: "WELCOME50",
        discount: "$50 OFF",
        title: "$50 off your first purchase sitewide",
        description: "Enjoy $50 welcome discount on your first Tenways smart electric bike order with code WELCOME50.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "tw-deal-5",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free standard shipping & 14-day home trial",
        description: "Enjoy 100% free doorstep delivery plus a 14-day test ride guarantee on all e-bike models.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 15. DESKTRONIC (UK / EU / US - Motorized Height-Adjustable Standing Desks)
  {
    id: 615,
    name: "Desktronic",
    slug: "desktronic",
    aliases: ["desktronic-uk", "desktronic-nl", "desktronic-us", "desktronic-se", "desktronic-de"],
    logo: "/logos/desktronic.png",
    website: "https://desktronic.co.uk/?ref=promoregistry",
    affiliate_url: "https://desktronic.co.uk/?ref=promoregistry",
    country: "GLOBAL",
    description: "European leader in premium ergonomic standing desks, smart motorized height-adjustable workstations, and orthopedic office chairs designed for health and productivity.",
    coupons: [
      {
        id: "dt-deal-1",
        code: "METHEWDIPPY",
        discount: "£15 / $15 OFF",
        title: "Save £15 / $15 off sitewide on motorized standing desks & chairs",
        description: "Apply verified code METHEWDIPPY at checkout for an instant £15 or $15 discount on HomePro and Flytta desks.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dt-deal-2",
        code: "METHEW",
        discount: "€15 KORTING",
        title: "€15 korting op in hoogte verstelbare bureaus en ergonomische stoelen",
        description: "Pak direct €15 korting op je sta-bureau met actiecode METHEW. Geverifieerd en werkend!",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dt-deal-3",
        code: "DESK10",
        discount: "10% OFF",
        title: "10% off accessories, monitor arms & anti-fatigue mats",
        description: "Save 10% on ergonomic accessories including heavy-duty monitor arms and anti-fatigue mats with code DESK10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dt-deal-4",
        code: "WELCOME20",
        discount: "£20 / €20 OFF",
        title: "£20 / €20 welcome voucher on your first standing desk",
        description: "Enjoy £20 / €20 off your first motorized sit-stand desk purchase sitewide with code WELCOME20.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dt-deal-5",
        code: "",
        discount: "FREE DELIVERY",
        title: "Free tracked UK, NL & EU shipping + 5-year warranty",
        description: "Enjoy 100% free tracked delivery across the UK and Europe plus a 5-year peace-of-mind warranty on all frames & motors.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 16. BOUQUETS BY POST (UK - Fresh Hand-Tied Flowers & Letterbox Gifts - 100% Auto-Applied)
  {
    id: 616,
    name: "Bouquets by Post",
    slug: "bouquets-by-post",
    aliases: ["bouquets-by-post-uk", "bouquetsbypost", "bouquetsbypost-com"],
    logo: "/logos/bouquets-by-post.png",
    website: "https://bouquetsbypost.com/muhammadhaziqueali",
    affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
    country: "UK",
    description: "Fresh British postal flowers hand-arranged and delivered direct to doors across the UK with free delivery and a 7-day freshness guarantee.",
    coupons: [
      {
        id: "bbp-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off fresh British postal flower bouquets (automatically applied)",
        description: "Save 20% on hand-arranged postal bouquets, birthday blooms, and anniversary arrangements. Discount applies automatically at checkout.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "bbp-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "FREE UK DELIVERY",
        title: "100% Free Royal Mail tracked delivery across the UK on all bouquets",
        description: "Enjoy guaranteed free delivery across England, Scotland, Wales, and Northern Ireland on all fresh bouquets.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "bbp-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "FROM £18",
        title: "Fresh postal bouquets from £18 with 7-day freshness guarantee",
        description: "Hand-arranged celebration flowers and seasonal postal stems direct through the letterbox starting from just £18.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "bbp-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "15% off letterbox flowers & luxury floral gifts (auto-applied)",
        description: "Get 15% off letterbox flowers carefully packed in protective boxes that slip easily through standard UK letterboxes.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "bbp-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE GIFT CARD",
        title: "Free personalized gift message card with every floral order",
        description: "Every postal flower bouquet includes a complimentary personalized greetings card automatically in your cart.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "bbp-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 30% OFF",
        title: "Up to 30% off seasonal roses, lilies & celebration hampers",
        description: "Save up to 30% on freshly picked carnations, freesia, and luxury postal roses delivered safely across the UK.",
        affiliate_url: "https://bouquetsbypost.com/muhammadhaziqueali",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 17. PARC ASTÉRIX (France / EU - Parc d'Attractions & Hôtels Gaulois)
  {
    id: 617,
    name: "Parc Astérix",
    slug: "parc-asterix",
    aliases: ["parc-asterix-fr", "parcasterix"],
    logo: "/logos/parc-asterix-fr.png",
    website: "https://tiqets.tpx.li/3c3lghGC",
    affiliate_url: "https://tiqets.tpx.li/3c3lghGC",
    country: "GLOBAL",
    description: "Billets officiels Parc Astérix en ligne : Noël Gaulois, tarifs datés avantageux et entrée mobile directe avec offres vérifiées.",
    coupons: [
      {
        id: "pa-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "NOËL 2026",
        title: "Offre Spéciale Noël Gaulois : Billets En Ligne à Tarif Réduit",
        description: "Profitez des meilleurs tarifs en ligne pour Noël Gaulois au Parc Astérix.",
        affiliate_url: "https://tiqets.tpx.li/3c3lghGC",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "pa-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "JUSQU'À -25%",
        title: "Billets Datés & Réservation Anticipée jusqu'à -25%",
        description: "Économisez jusqu'à 25% sur vos billets datés en réservant en ligne à l'avance.",
        affiliate_url: "https://tiqets.tpx.li/3c3lghGC",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "pa-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "OFFRE TRIBU",
        title: "Tarif Tribu & Famille sur les Billets Parc Astérix",
        description: "Réduction appliquée automatiquement pour les sorties en famille ou en groupe.",
        affiliate_url: "https://tiqets.tpx.li/3c3lghGC",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "pa-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "MOBILE PASS",
        title: "Billets Mobiles Instantanés – Coupe-File aux Caisses",
        description: "Recevez vos billets sur smartphone sans impression et entrez directement au parc.",
        affiliate_url: "https://tiqets.tpx.li/3c3lghGC",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },
  {
    id: 730,
    name: "Chomp Shop",
    slug: "chompshop",
    aliases: ["chomp-shop", "chompshop-com", "chompsaw", "chomp-saw", "chompshop-us"],
    website: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
    affiliate_url: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
    logo: "/logos/chompshop.png",
    country: "US",
    description: "Award-winning kid-safe ChompSaw cardboard power tools, 3D STEAM project packs, and maker accessories.",
    coupons: [
      {
        id: "chomp-code-1",
        code: "RICHARD",
        is_auto_applied: false,
        discount: "45% OFF",
        title: "45% off coupon code",
        description: "Save up to 45% on ChompSaw tool sets and craft supplies.",
        affiliate_url: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
        is_verified: true,
        expiry_date: "Dec 31, 2026"
      },
      {
        id: "chomp-code-2",
        code: "RICHARD",
        is_auto_applied: false,
        discount: "40% OFF",
        title: "40% off cardboard power saws",
        description: "40% off ChompSaw maker tools and accessories.",
        affiliate_url: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
        is_verified: true,
        expiry_date: "Dec 31, 2026"
      },
      {
        id: "chomp-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "15% off on bundles",
        description: "15% off ChompSaw tool and materials bundles.",
        affiliate_url: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
        is_verified: true,
        expiry_date: "Dec 31, 2026"
      },
      {
        id: "chomp-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIP",
        title: "Free US shipping on orders $75+",
        description: "Free standard US delivery on eligible orders over $75.",
        affiliate_url: "https://chompshop.com?sca_ref=12856609.Lf9yzUKdKlYYijh&utm_source=chompsquad&utm_medium=affiliate&utm_campaign=richard-wade",
        is_verified: true,
        expiry_date: "Dec 31, 2026"
      }
    ]
  },

  // 19. RONE NUTRITION (Run On Nature's Energy - Clean Natural Energy & Performance)
  {
    id: 731,
    name: "RONE Nutrition",
    slug: "rone-nutrition",
    aliases: ["ronenutrition", "rone", "rone-nutrition-us", "ronenutrition-us"],
    website: "https://www.ronenutrition.com/Methew",
    affiliate_url: "https://www.ronenutrition.com/Methew",
    logo: "/logos/rone-official-yellow.png",
    country: "US",
    description: "Run On Nature's Energy (RONE Nutrition). 100% natural Supercharged Honey energy packs, raw honey with green tea caffeine, lion's mane mushroom adaptogens, and electrolyte hydration.",
    coupons: [
      {
        id: "rone-deal-1",
        code: "METHEW",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "Exclusive 20% Off Entire RONE Order",
        description: "Save an exclusive 20% on all natural Supercharged Honey endurance packs and clean adaptogen mixes using verified code METHEW.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-19"
      },
      {
        id: "rone-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 55%",
        title: "Up to 55% Off Seasonal Vitality & Energy Bundles",
        description: "Save up to 55% with limited-time seasonal savings on multipack Supercharged Honey supplies and workout nutrition.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-14"
      },
      {
        id: "rone-deal-3",
        code: "METHEW",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "15% Off Sitewide Promo Code (Verified Working)",
        description: "Apply active promo code METHEW at checkout to receive an instant 15% discount across all energy honey pouches.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-16"
      },
      {
        id: "rone-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "$49.95 ONLY",
        title: "Supercharged Honey 30-Day Pouch Just $49.95",
        description: "Grab the flagship single 30-serving pouch of raw honey infused with green tea caffeine & lion's mane for only $49.95.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-16"
      },
      {
        id: "rone-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free Tracked Nationwide Doorstep Delivery",
        description: "Receive 100% free tracked standard shipping across the United States calculated automatically on qualifying domestic orders.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-14"
      },
      {
        id: "rone-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "50% OFF",
        title: "Save 50% on Featured Antioxidant Honey Flavors",
        description: "Special half-price savings on select seasonal honey infusions and electrolyte hydration blends while stocks last.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-13"
      },
      {
        id: "rone-deal-7",
        code: "",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "Stock & Save: 15% Off 4+ Pouch Volume Pack",
        description: "Order in volume to maximize endurance savings — get an automatic 15% reduction when purchasing 4 bags or more.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-16"
      },
      {
        id: "rone-deal-8",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "Trio Pack Savings: 10% Off 3-Bag Endurance Bundle",
        description: "Order a 3-pack performance bundle of clean honey energy and receive an automatic 10% discount at checkout.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-17"
      },
      {
        id: "rone-deal-9",
        code: "",
        is_auto_applied: true,
        discount: "5% OFF",
        title: "Twin Pack Deal: 5% Off Any 2 Bags of Energy Honey",
        description: "Double up on clean stamina and get an instant 5% price reduction when grabbing a twin pack of Supercharged Honey.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-16"
      },
      {
        id: "rone-deal-10",
        code: "",
        is_auto_applied: true,
        discount: "5% OFF",
        title: "Join the VIP Honey Club: 5% Off First Purchase",
        description: "Subscribe to the official RONE insider newsletter for instant 5% discount access and product release notifications.",
        affiliate_url: "https://www.ronenutrition.com/Methew",
        is_verified: true,
        expiry_date: "2026-11-16"
      }
    ]
  },

  // 20. USA BERKEY FILTERS (Gravity-Fed Water Purification Systems & Replacement Elements)
    {
    id: 734,
    name: "The Berkey",
    slug: "the-berkey",
    aliases: ["theberkey", "the-berkey-filters", "theberkeyfilters", "the-berkey-water-filters"],
    website: "https://theberkey.com/?rfsn=9428965.01bcd90",
    affiliate_url: "https://theberkey.com/?rfsn=9428965.01bcd90",
    logo: "/logos/the-berkey.png",
    country: "US",
    description: "Official authorized dealer of genuine Berkey water filtration systems since 2016. Shop authentic Big, Travel, Royal systems, Black Berkey replacement filters, and accessories.",
    coupons: [
      {
        id: "the-berkey-deal-1",
        code: "10OFFBERKEY",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off verified promo code sitewide",
        description: "Apply verified promo code 10OFFBERKEY at checkout to save 10% on authentic Berkey water filtration systems and bundles.",
        affiliate_url: "https://theberkey.com/?rfsn=9428965.01bcd90",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "the-berkey-deal-2",
        code: "10OFFBERKEY",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off discount code on Black Berkey replacement elements",
        description: "Save 10% on genuine Black Berkey replacement filters and fluoride elements using promo code 10OFFBERKEY.",
        affiliate_url: "https://theberkey.com/?rfsn=9428965.01bcd90",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "the-berkey-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "BUNDLE SALE",
        title: "Big Berkey and Royal Berkey stainless steel bundle deals",
        description: "Save on complete stainless steel gravity water filter systems. Applied automatically at checkout.",
        affiliate_url: "https://theberkey.com/?rfsn=9428965.01bcd90",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "the-berkey-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US shipping on qualifying system orders",
        description: "Enjoy zero shipping costs automatically calculated on eligible Berkey water purification system orders.",
        affiliate_url: "https://theberkey.com/?rfsn=9428965.01bcd90",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },
{
    id: 732,
    name: "USA Berkey Filters",
    slug: "usa-berkey-filters",
    aliases: ["usa-berkey-filters-us", "berkey-filters", "berkey"],
    website: "https://www.usaberkeyfilters.com/aff/271/",
    affiliate_url: "https://www.usaberkeyfilters.com/aff/271/",
    logo: "/logos/usa-berkey-filters.png",
    country: "US",
    description: "World-leader in gravity-fed water purification systems, authentic Black Berkey replacement filters, stainless steel systems, and fluoride reduction elements.",
    coupons: [
      {
        id: "berkey-deal-271-1",
        code: "USA20",
        is_auto_applied: true,
        discount: "35% OFF",
        title: "Up to 35% Off USA Berkey Filters Systems & Bundles",
        description: "Save up to 35% on authentic USA Berkey water filtration systems and bundles.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/271/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-271-2",
        code: "USA20",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off discount code on Black Berkey replacement elements",
        description: "Save 20% on genuine Black Berkey replacement filters and fluoride elements using promo code USA20.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/271/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-271-3",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 35%",
        title: "Up to 35% off weekly flash sales on Big Berkey systems",
        description: "Save up to 35% on complete stainless steel gravity water filter systems. Applied automatically in cart.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/271/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-271-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US shipping on all system orders",
        description: "Enjoy zero shipping costs automatically calculated on all Berkey water purification system orders.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/271/",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },
  {
    id: 733,
    name: "USA Berkey Water Systems",
    slug: "usaberkeyfilters",
    aliases: ["usaberkeyfilters-us", "usa-berkey", "usaberkey", "usa-berkey-us"],
    website: "https://www.usaberkeyfilters.com/aff/282/",
    affiliate_url: "https://www.usaberkeyfilters.com/aff/282/",
    logo: "/logos/usa-berkey-filters.png",
    country: "US",
    description: "Authorized provider of gravity-fed water purification systems, genuine Black Berkey replacement filters, and water filtration accessories.",
    coupons: [
      {
        id: "berkey-deal-282-1",
        code: "USA20",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off exclusive coupon code sitewide",
        description: "Apply verified promo code USA20 at checkout to save 20% on authentic Berkey water filtration systems and bundles.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/282/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-282-2",
        code: "USA20",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off discount code on Black Berkey replacement elements",
        description: "Save 20% on genuine Black Berkey replacement filters and fluoride elements using promo code USA20.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/282/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-282-3",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 35%",
        title: "Up to 35% off weekly flash sales on Big Berkey systems",
        description: "Save up to 35% on complete stainless steel gravity water filter systems. Applied automatically in cart.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/282/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "berkey-deal-282-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US shipping on all system orders",
        description: "Enjoy zero shipping costs automatically calculated on all Berkey water purification system orders.",
        affiliate_url: "https://www.usaberkeyfilters.com/aff/282/",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 21. DAKVOORDEELSHOP (Netherlands EPDM Roofing Expert - MRGE 4.9% CPA)
  {
    id: 801,
    name: "Dakvoordeelshop",
    slug: "dakvoordeelshop",
    aliases: ["dakvoordeelshop-nl", "dakvoordeel"],
    website: "https://www.dakvoordeelshop.nl/",
    affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fwww.dakvoordeelshop.nl%2F",
    logo: "/logos/dakvoordeelshop.png",
    country: "GLOBAL",
    description: "Dé specialist in complete EPDM dakbedekking pakketten, PIR isolatieplaten, aluminium daktrimmen en hemelwaterafvoer in Nederland.",
    coupons: [
      {
        id: "dak-deal-1",
        code: "MARKTPLAATS",
        is_auto_applied: false,
        discount: "5% KORTING",
        title: "5% kortingscode op gehele bestelling bij Dakvoordeelshop",
        description: "Gebruik actiecode MARKTPLAATS in het winkelmandje voor 5% directe korting op EPDM dakbedekking en accessoires.",
        affiliate_url: "https://www.dakvoordeelshop.nl/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dak-deal-2",
        code: "WEEKENDVOORDEEL5",
        is_auto_applied: false,
        discount: "5% KORTING",
        title: "5% weekend actiecode op dakisolatie en EPDM folie",
        description: "Ontvang 5% extra voordeel op hoogwaardige PIR isolatieplaten en daktrimmen met actiecode WEEKENDVOORDEEL5.",
        affiliate_url: "https://www.dakvoordeelshop.nl/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dak-deal-3",
        code: "WELKOM5",
        is_auto_applied: false,
        discount: "5% WELKOMSTKORTING",
        title: "5% welkomstkorting voor nieuwe klanten bij Dakvoordeelshop",
        description: "Direct 5% korting op je eerste bestelling EPDM pakketten en PIR dakisolatie met actiecode WELKOM5.",
        affiliate_url: "https://www.dakvoordeelshop.nl/",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "dak-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "GRATIS BEZORGD",
        title: "Gratis verzending in Nederland en België vanaf €250",
        description: "Plaats een bestelling vanaf €250 en ontvang gratis levering van EPDM rollen en zware isolatieplaten.",
        affiliate_url: "https://www.dakvoordeelshop.nl/",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 22. INTO-LED (Netherlands & Europe LED Lighting Expert - MRGE 9% CPA)
  {
    id: 802,
    name: "Into-LED",
    slug: "into-led",
    aliases: ["intoled", "into-led-nl", "intoled-nl"],
    website: "https://www.into-led.com/nl",
    affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fwww.into-led.com%2Fnl",
    logo: "/logos/into-led.png",
    country: "GLOBAL",
    description: "Dé grootste online specialist in energiezuinige LED verlichting, smart verlichting, industriële LED panelen en buitenverlichting.",
    coupons: [
      {
        id: "intoled-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "TOT 60% KORTING",
        title: "Tot 60% korting op LED binnen- en buitenverlichting in de sale",
        description: "Profiteer van directe seizoensafprijzingen op WiFi lampen, inbouwspots en waterdichte tuinverlichting. Geen code nodig, korting wordt automatisch verrekend in de winkelwagen.",
        affiliate_url: "https://www.into-led.com/nl",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "intoled-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "GRATIS VERZENDING",
        title: "Gratis verzending binnen Nederland en België vanaf €50",
        description: "Bestel voor minstens €50 aan LED panelen, slimme lampen of toebehoren en ontvang gratis snelle bezorging inclusief betrouwbare Track & Trace.",
        affiliate_url: "https://www.into-led.com/nl",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "intoled-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "5 JAAR GARANTIE",
        title: "Standaard 5 jaar omruilgarantie op professionele LED panelen",
        description: "Zorgeloos zakelijk en particulier bestellen met 5 jaar fabrieksgarantie en 30 dagen bedenktermijn op armaturen en professionele LED panelen.",
        affiliate_url: "https://www.into-led.com/nl",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "intoled-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "TOT 40% STAFFEL",
        title: "Tot 40% staffelkorting op grootverpakkingen en projectverlichting",
        description: "Directe volumekorting voor doe-het-zelvers, installateurs en bedrijven bij grotere aantallen. Automatisch berekend bij het toevoegen aan winkelmand.",
        affiliate_url: "https://www.into-led.com/nl",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 23. MAGICSHINE (High-Performance Bike Lights & Cycling Gear - MRGE 10% CPA)
  {
    id: 803,
    name: "Magicshine",
    slug: "magicshine",
    aliases: ["magicshine-us", "magic-shine"],
    website: "https://magicshine.com",
    affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fmagicshine.com",
    logo: "/logos/magicshine.png",
    country: "US",
    description: "World leader in high-lumen bike headlights, rechargeable cycling tail lights, Garmin-compatible mounts, and night-riding cycling safety gear.",
    coupons: [
      {
        id: "magicshine-deal-1",
        code: "MTBVIP",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off MTB trail lights and bike headlights with coupon code",
        description: "Apply verified promo code MTBVIP at checkout to receive 15% off on Monteer, Allty, and Seemee series.",
        affiliate_url: "https://magicshine.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "magicshine-deal-2",
        code: "WELCOM15",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off first order with email newsletter registration",
        description: "Save 15% on high-lumen bicycle headlights and cycling safety gear using discount code WELCOM15.",
        affiliate_url: "https://magicshine.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "magicshine-deal-3",
        code: "MSFANS",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off official fan community promo code sitewide",
        description: "Enter coupon code MSFANS for 15% off bike lights and rechargeable cycling safety bundles.",
        affiliate_url: "https://magicshine.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "magicshine-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE US SHIPPING",
        title: "Free tracked US shipping on orders over $50",
        description: "Automatic free delivery applied at checkout for all domestic orders reaching $50 or more.",
        affiliate_url: "https://magicshine.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 24. RENPHO (Smart Health Scales, Massagers & Wellness Gear - MRGE 5% CPA)
  {
    id: 804,
    name: "RENPHO",
    slug: "renpho",
    aliases: ["renpho-us"],
    website: "https://renpho.com",
    affiliate_url: "https://renpho.com",
    logo: "/logos/renpho.png",
    country: "US",
    description: "Pioneering smart wellness technology: Bluetooth smart body fat scales, percussion massage guns, heated eye massagers, and smart fitness bikes.",
    coupons: [
      {
        id: "renpho-deal-1",
        code: "WBROOKS8",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% off verified partner discount code sitewide",
        description: "Apply working coupon code WBROOKS8 in your cart for 10% off smart body composition scales and massagers.",
        affiliate_url: "https://renpho.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "renpho-deal-2",
        code: "WRRENPHO15L",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off promo code on smart scales & eye massagers",
        description: "Save 15% on bestselling Eyeris eye massagers and Elis smart scales with verified code WRRENPHO15L.",
        affiliate_url: "https://renpho.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "renpho-deal-3",
        code: "KICK15",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off seasonal wellness promo code",
        description: "Use active discount code KICK15 for 15% off percussion massage guns, air purifiers, and AI smart bikes.",
        affiliate_url: "https://renpho.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "renpho-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free standard shipping on all US orders",
        description: "Enjoy zero shipping fees calculated automatically on all orders delivered anywhere within the continental United States.",
        affiliate_url: "https://renpho.com",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 25. PONGBOT (AI Tennis Ball Machines & Intelligent Table Tennis Robots - Direct UpPromote)
  {
    id: 805,
    name: "PongBot",
    slug: "pongbot",
    aliases: ["pongbot-us", "pongbotsports", "pongbot-sports", "pong-bot", "pongbot-deals", "pongbot-robot"],
    website: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
    affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
    logo: "/logos/pongbot.png",
    country: "US",
    description: "Industry-leading AI tennis ball machines and smart table tennis robots: Pace S Pro, Nova S Pro, Omni S Pro, and adaptive solo training systems.",
    coupons: [
      {
        id: "pongbot-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "UP TO $900 OFF",
        title: "Save up to $900 on Aura AI multi-sport training robot",
        description: "Transform your court practice with pro-level trajectory control and up to $900 in direct package savings on the Aura AI system. No coupon code needed.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 55% OFF",
        title: "Up to 55% off limited-time warehouse & seasonal specials",
        description: "Limited-time warehouse specials featuring massive markdowns across top-rated tennis ball machines and table tennis robots. Instant discount activated directly.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "50% OFF",
        title: "50% off Nova S smart table tennis trainer",
        description: "Master your spin and footwork drills at half price. Instant 50% discount automatically applied on Nova S training robots.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "$100 OFF",
        title: "$100 direct manufacturer discount on flagship robot systems",
        description: "Upgrade your solo training setup and get $100 instant direct manufacturer savings on premium robot packages over $1,000.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US courier delivery on all machines",
        description: "Every PongBot sports robot ships 100% free with full tracking and protective packaging right to your doorstep across the US.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "45% OFF",
        title: "45% off Omni S Plus adaptive ball launcher",
        description: "Get 45% direct factory savings on custom spin drills and programmable shot rhythms on tournament-grade Omni S Plus.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-7",
        code: "",
        is_auto_applied: true,
        discount: "40% OFF",
        title: "40% off robot starter bundles & catch net kits",
        description: "Bundle and save 40% automatically on automatic recycling collection nets, multi-ball feeders, and wireless remote accessories.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-8",
        code: "",
        is_auto_applied: true,
        discount: "FREE GIFT",
        title: "Free practice accessory bundle on qualifying orders",
        description: "Score a complimentary set of high-durability training balls and setup essentials automatically added with select robot models.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-9",
        code: "",
        is_auto_applied: true,
        discount: "35% OFF",
        title: "35% off Halo S Pro adaptive training robot",
        description: "Experience realistic match simulation drills and dynamic ball feeds with 35% discount on Halo S Pro units.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      },
      {
        id: "pongbot-deal-10",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% direct welcome discount for first-time players",
        description: "New to PongBot? Unlock an easy 10% direct welcome savings across training equipment on your initial order.",
        affiliate_url: "https://store.pongbotsports.com/?sca_ref=12565715.tCWxyKe3eRDS01",
        is_verified: true,
        expiry_date: "2026-11-28"
      }
    ]
  },

  // 26. WOODLAND DIRECT (Fireplaces, Gas Logs, Fire Pits & Outdoor Living - Chirpy Link)
  {
    id: 806,
    name: "Woodland Direct",
    slug: "woodland-direct",
    aliases: ["woodland-direct-us", "woodlanddirect", "woodlanddirect-us"],
    website: "https://www.woodlanddirect.com",
    affiliate_url: "https://chirpy.st/u26844_U5XHl0",
    logo: "/logos/woodland-direct.png",
    country: "US",
    description: "America's premier online store for gas & wood fireplaces, chimney caps, gas logs, fire pits, patio heaters, BBQ grills, and premium outdoor living.",
    coupons: [
      {
        id: "woodland-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off verified discount on fireplaces, patio & outdoor living",
        description: "Save 10% automatically applied through this exclusive partner link on fireplaces, fire pits, patio furniture, and accessories.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "Up to 20% off on selected items and seasonal clearance",
        description: "Save up to 20% on selected gas logs, fire bowls, and outdoor accessories. Discount applied automatically at checkout.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off on DCS grills & premium outdoor kitchens",
        description: "Instant 10% discount automatically unlocked on DCS gas grills and outdoor kitchen components.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free shipping on qualifying orders over $99",
        description: "Enjoy free standard shipping to the contiguous US on thousands of products when you spend $99 or more.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off on vented & ventless gas log sets",
        description: "Save 10% automatically on top-rated gas log sets. Includes natural gas and liquid propane configurations.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "FROM $349",
        title: "Gas fire pits and outdoor fire tables starting from $349",
        description: "Explore a massive selection of propane and natural gas fire pits starting at just $349 with fast home delivery.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-7",
        code: "",
        is_auto_applied: true,
        discount: "FROM $476",
        title: "Luxury patio furniture and dining collections from $476",
        description: "Shop all-weather wicker, aluminum, and teak outdoor patio furniture sets starting from $476.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-8",
        code: "",
        is_auto_applied: true,
        discount: "FROM $1,069",
        title: "Wood fireplaces and high-efficiency wood inserts from $1,069",
        description: "Discover EPA-certified wood burning fireplaces, zero-clearance models, and stove inserts starting at $1,069.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-9",
        code: "",
        is_auto_applied: true,
        discount: "10% OFF",
        title: "10% off on newsletter email sign-up",
        description: "Sign up for Woodland Direct emails to receive an instant 10% discount on your upcoming purchase.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "woodland-deal-10",
        code: "",
        is_auto_applied: true,
        discount: "5% OFF",
        title: "5% off on BBQ grills & smokers",
        description: "Automatic 5% savings applied on built-in and freestanding BBQ grills and smokers.",
        affiliate_url: "https://chirpy.st/u26844_U5XHl0",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 27. RGB HALO KITS (Automotive Headlight Halos, Underglow & LED Lighting - UpPromote)
  {
    id: 807,
    name: "RGB Halo Kits",
    slug: "rgb-halo-kits",
    aliases: ["rgbhalokits", "rgb-halo-kit", "rgbhalokit"],
    website: "https://rgbhalokits.com",
    affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
    logo: "/logos/rgb-halo-kits.png",
    country: "US",
    description: "Industry-leading automotive custom lighting: Flow Series color-chasing halo headlight kits, RGBW DRL boards, LED underglow kits, lighted badges, and twinkle starlight headliners.",
    coupons: [
      {
        id: "rgb-deal-1",
        code: "RGBMETHEWDIPPY",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off verified exclusive partner discount code sitewide",
        description: "Apply working coupon code RGBMETHEWDIPPY at checkout to unlock 15% off halo kits, DRL boards, underglow, and LED emblems.",
        affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rgb-deal-2",
        code: "FLOW10",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% off promo code on Flow Series multicolor halo kits",
        description: "Save 10% on app-controlled sequential chasing LED halo rings and custom vehicle DRL board upgrades with code FLOW10.",
        affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rgb-deal-3",
        code: "UNDERGLOW15",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off discount code on LED underglow & wheel ring kits",
        description: "Use active voucher code UNDERGLOW15 to receive 15% off high-output 4pc & 6pc flexible underbody light strips and quad wheel lights.",
        affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rgb-deal-4",
        code: "STARLIGHT20",
        is_auto_applied: false,
        discount: "$20 OFF",
        title: "$20 off coupon on twinkle starlight fiber optic ceiling kits",
        description: "Get $20 instant savings on 650-piece and 1000-piece Bluetooth twinkle fiber optic starlight headliner bundles with code STARLIGHT20.",
        affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rgb-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US ground shipping on orders over $150",
        description: "Enjoy zero shipping costs automatically applied at checkout for all domestic US orders over $150.",
        affiliate_url: "https://rgbhalokits.com?sca_ref=12581527.Berepf0CbvflW",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 28. SWA SABERS (Combat Dueling Sabers, Neopixel & Replica Lightsabers - UpPromote Direct)
  {
    id: 808,
    name: "SWA Sabers",
    slug: "swa-sabers",
    aliases: ["swasabers", "swa-saber", "swasaber"],
    website: "https://swasabers.com",
    affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
    logo: "/logos/swa-sabers.png",
    country: "US",
    description: "The most trusted lightsabers in the galaxy: heavy dueling combat sabers, Neopixel, Xenopixel V3, Proffie 2.2 boards, and collector-grade screen-accurate replica hilts.",
    coupons: [
      {
        id: "swa-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 25% OFF",
        title: "Up to 25% off automatic sitewide discount on custom lightsabers",
        description: "Instant discount automatically activated through this official partner link on all Xenopixel, Proffie, and Baselit dueling sabers.",
        affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "swa-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "UP TO $100 OFF",
        title: "Save up to $100 on Neopixel & Proffie flagship replica hilts",
        description: "Automatic price drops on iconic collector replica sabers including Ahsoka, Anakin, Luke, Vader, and Kenobi configurations.",
        affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "swa-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "FROM $79",
        title: "Baselit combat dueling lightsabers starting from just $79",
        description: "Heavy-grade aircraft aluminum hilt dueling sabers with 12 sound fonts and smooth swing technology starting at $79.",
        affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "swa-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked galaxy courier shipping on orders over $100",
        description: "Receive free insured delivery with live tracking numbers on all lightsaber orders totaling $100 or more.",
        affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "swa-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "SPECIAL DEAL",
        title: "Mystery Saber Box offers with guaranteed pixel & hilt upgrades",
        description: "Unlock limited edition mystery saber box tiers with guaranteed high-tier blade upgrades and accessory cases.",
        affiliate_url: "https://swasabers.com?sca_ref=12581612.1kP736bJt9AA",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // Staged for live launch upon user request:
    // 29. LARINE (Remineralizing Gum, Mints & Oral Probiotic Care - Snowball / BuyLarine)
  {
    id: 809,
    name: "Larine",
    slug: "larine",
    aliases: ["larine-us", "buylarine", "buylarine-com", "larine-co"],
    website: "https://www.buylarine.com",
    affiliate_url: "https://www.buylarine.com/METHEW23131",
    logo: "/logos/larine.png",
    country: "US",
    description: "Doctor-formulated remineralizing oral care: sugar-free enamel repair chewing gum, breath mints, remineralizing pouches, and oral probiotic starter kits.",
    coupons: [
      {
        id: "larine-deal-1",
        code: "METHEW23131",
        is_auto_applied: false,
        discount: "15% OFF",
        title: "15% off verified exclusive discount code sitewide",
        description: "Apply working coupon code METHEW23131 at checkout to save 15% on remineralizing gum, mints, and oral health bundles.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "larine-deal-2",
        code: "METHEW23131",
        is_auto_applied: false,
        discount: "10% OFF",
        title: "10% off verified promo code on all enamel care kits",
        description: "Use active discount code METHEW23131 to unlock savings on Enamel Starter Kits and variety packs.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "larine-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 60% OFF",
        title: "Up to 60% off on Enamel Starter Kits & bundles",
        description: "Save up to 60% on complete remineralizing starter sets with gum, mints, and pouches automatically at checkout.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "larine-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "UP TO $80 OFF",
        title: "Up to $80 off on bulk remineralizing gum boxes",
        description: "Get up to $80 in instant volume savings when purchasing multi-box bundles of nano-hydroxyapatite gum.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "larine-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "25% OFF",
        title: "25% off on long-lasting fresh breath mints",
        description: "Enjoy 25% off clean ingredient breath mints designed to balance your oral microbiome.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "larine-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free US standard shipping on qualifying orders",
        description: "Automatic free delivery applied at checkout on all eligible domestic US subscriptions and bundles.",
        affiliate_url: "https://www.buylarine.com/METHEW23131",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 30. PLATED SKIN SCIENCE (Exosome Skincare & Anti-Aging Serums - MRGE 10% CPA)
  {
    id: 810,
    name: "Plated Skin Science",
    slug: "plated-skin",
    aliases: ["plated-skin-science", "plated", "buypated", "platedskinscience"],
    website: "https://platedskinscience.com",
    affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
    logo: "/logos/plated-skin.png",
    country: "US",
    description: "Breakthrough exosome skincare formulated with Renewosome™ technology. Clinically proven to accelerate cellular renewal, reduce redness, and smooth deep wrinkles.",
    coupons: [
      {
        id: "plated-deal-1",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "Up to 20% off auto-applied at checkout",
        description: "Receive an instant 20% discount on clinically proven exosome serums automatically applied at cart. No coupon code required.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "plated-deal-2",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off INTENSE Serum for rapid cellular renewal",
        description: "Enjoy 20% off highest-concentration exosome INTENSE Serum automatically activated at checkout. No code needed.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "plated-deal-3",
        code: "",
        is_auto_applied: true,
        discount: "15% OFF",
        title: "15% off DAILY Serum for radiant skin barrier repair",
        description: "Save 15% on DAILY exosome serum designed to defend against environmental aging. No promo code needed.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "plated-deal-4",
        code: "",
        is_auto_applied: true,
        discount: "20% OFF",
        title: "20% off CALM Serum and Hair Density Recovery Serum",
        description: "Instant 20% savings on scalp revitalization and post-procedure calm serums applied directly at checkout.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "plated-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "UP TO $65 OFF",
        title: "Up to $65 off on Duo & Trio Skincare Bundles",
        description: "Save up to $65 automatically when purchasing the complete Intense + Daily serum regimen bundle.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "plated-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free tracked US shipping on all skincare orders",
        description: "Enjoy 100% complimentary tracked delivery across the United States automatically applied at checkout.",
        affiliate_url: "https://connectadtrack.com/?s=cpa&u=4scw8ip03bvjtb1113tujbn362i4gnjwwbtf6e27fhe0piecupu&url=https%3A%2F%2Fplatedskinscience.com%2F",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 31. NUVIO RECOVERY (Red Light Therapy, Infrared Saunas & Ice Baths)
  {
    id: 811,
    name: "Nuvio Recovery",
    slug: "nuvio-recovery",
    aliases: ["nuvio", "nuviorecovery", "nuvio-us"],
    website: "https://nuviorecovery.com",
    affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
    logo: "/logos/nuvio-recovery.png",
    country: "US",
    description: "Professional-grade wellness and recovery equipment: high-irradiance red light therapy panels, portable infrared home saunas, ice baths, and cold plunge systems.",
    coupons: [
      {
        id: "nuvio-deal-1",
        code: "METHEW50",
        is_auto_applied: false,
        discount: "$50 OFF",
        title: "$50 off verified discount code sitewide",
        description: "Save an instant $50 on any red light therapy panel, infrared sauna, or cold plunge tub with code METHEW50.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "nuvio-deal-2",
        code: "METHEW50",
        is_auto_applied: false,
        discount: "$50 OFF",
        title: "$50 off clinical red light therapy panels",
        description: "Apply promo code METHEW50 to receive $50 off targeted and full-body medical-grade red light panels.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "nuvio-deal-3",
        code: "METHEW50",
        is_auto_applied: false,
        discount: "$50 OFF",
        title: "$50 off portable infrared home saunas & domes",
        description: "Get $50 off premium low-EMF infrared saunas and sauna blankets with working voucher code METHEW50.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "nuvio-deal-4",
        code: "METHEW50",
        is_auto_applied: false,
        discount: "$50 OFF",
        title: "$50 off portable ice baths & cold plunge tubs",
        description: "Take $50 off insulated ice bath recovery tubs and cold water plunge systems using code METHEW50.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "nuvio-deal-5",
        code: "",
        is_auto_applied: true,
        discount: "UP TO 35% OFF",
        title: "Up to 35% off recovery bundle packs",
        description: "Save up to 35% on combo recovery kits combining infrared sauna blankets and red light therapy units.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "nuvio-deal-6",
        code: "",
        is_auto_applied: true,
        discount: "FREE SHIPPING",
        title: "Free express shipping + 1-year full warranty",
        description: "All orders include fast express doorstep shipping, 30-day money-back guarantee, and full 1-year product warranty.",
        affiliate_url: "https://nuviorecovery.com/collections/all-products?sca_ref=12515963.4GAOkTKNceGUU",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 166. RENUE BY SCIENCE (US - NMN & Cellular Longevity Supplements - Weekly PayPal Payouts)
  {
    id: 766,
    name: "Renue By Science",
    slug: "renue-by-science",
    aliases: ["renuebyscience", "renue", "renue-science", "renue-by-science-us"],
    logo: "https://logo.clearbit.com/renuebyscience.com",
    website: "https://renuebyscience.com",
    affiliate_url: "https://renuebyscience.com",
    country: "US",
    description: "Research-backed liposomal NMN, NAD+ precursors, resveratrol, and cellular longevity supplements formulated for maximum bioavailability.",
    coupons: [
      {
        id: "rbs-deal-1",
        code: "RENUE10",
        discount: "10% OFF",
        title: "10% off sitewide on Liposomal NMN & NAD+ Longevity Supplements",
        description: "Apply verified discount code RENUE10 at checkout for 10% off all liposomal capsules, sublingual powders, and NAD+ nasal sprays.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rbs-deal-2",
        code: "LONGEVITY15",
        discount: "15% OFF",
        title: "15% off Subscribe & Save cellular longevity bundles",
        description: "Save 15% on recurring liposomal NMN, Spermidine, and Quercetin bundles with verified promo code LONGEVITY15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "rbs-deal-3",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free US tracked shipping on all longevity orders over $50",
        description: "Enjoy fast, complimentary tracked delivery across the United States on orders of $50 or more.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 167. COMMOMY DECOR (US - 3D Peel & Stick Wall Tiles - Weekly UpPromote Payouts)
  {
    id: 767,
    name: "Commomy Decor",
    slug: "commomy",
    aliases: ["commomy-decor", "commomydecor", "commomy-tiles", "commomy-us"],
    logo: "https://logo.clearbit.com/commomy.com",
    website: "https://commomy.com",
    affiliate_url: "https://commomy.com",
    country: "US",
    description: "3D peel-and-stick backsplash wall tiles, faux brick panels, stone textures, and DIY kitchen & fireplace makeover tiles.",
    coupons: [
      {
        id: "cmy-deal-1",
        code: "COMMOMY15",
        discount: "15% OFF",
        title: "15% off sitewide on 3D Peel & Stick Wall Tiles",
        description: "Use verified coupon code COMMOMY15 for 15% instant discount on faux brick, stone, and kitchen backsplash tiles.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "cmy-deal-2",
        code: "DECOR20",
        discount: "20% OFF",
        title: "20% off multi-pack room renovation tile bundles",
        description: "Save 20% when ordering 20+ piece 3D wall tile bulk renovation sets with code DECOR20.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "cmy-deal-3",
        code: "",
        discount: "FREE SHIPPING",
        title: "Free US shipping on qualifying DIY home tile orders",
        description: "Complimentary doorstep delivery on all qualifying peel-and-stick wall tile packages.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 168. PETALS AND TAILS (US - CBD Pet Wellness & Oils - Paid Every Friday)
  {
    id: 768,
    name: "Petals and Tails",
    slug: "petals-and-tails",
    aliases: ["petalsandtails", "petals-tails", "petals-and-tails-us"],
    logo: "https://logo.clearbit.com/petalsandtails.com",
    website: "https://petalsandtails.com",
    affiliate_url: "https://petalsandtails.com",
    country: "US",
    description: "Organic hemp oil tinctures, calming chews, salmon oil supplements, and natural paw care formulated for dogs and cats.",
    coupons: [
      {
        id: "pat-deal-1",
        code: "PETALS15",
        discount: "15% OFF",
        title: "15% off sitewide on Calming Pet Hemp Oils & Chews",
        description: "Redeem verified code PETALS15 at checkout for 15% off all organic pet tinctures, treats, and grooming balms.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "pat-deal-2",
        code: "PAWS20",
        discount: "20% OFF",
        title: "20% off first auto-ship pet wellness bundle",
        description: "Get 20% off your initial pet wellness bundle order with coupon code PAWS20.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 169. ENIGWATCH (US - Luxury Watch Winders & Biometric Safes - Weekly Payouts)
  {
    id: 769,
    name: "Enigwatch",
    slug: "enigwatch",
    aliases: ["enigwatch-us", "enig-watch"],
    logo: "https://logo.clearbit.com/enigwatch.com",
    website: "https://enigwatch.com",
    affiliate_url: "https://enigwatch.com",
    country: "US",
    description: "Handcrafted luxury automatic watch winders, biometric fingerprint watch safes, and multi-rotor collector cabinets.",
    coupons: [
      {
        id: "eng-deal-1",
        code: "ENIG10",
        discount: "10% OFF",
        title: "10% off Luxury Automatic Watch Winders & Collector Safes",
        description: "Save 10% on silent Japanese Mabuchi motor watch winders and biometric safes with code ENIG10.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "eng-deal-2",
        code: "",
        discount: "$75 OFF",
        title: "Up to $75 off Multi-Watch Cabinet Winders + Free Insured Shipping",
        description: "Instant savings on 6-watch and 12-watch luxury cabinets with free insured global delivery.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 170. UPERFECT (US / Global - 4K Portable Gaming & OLED Monitors)
  {
    id: 770,
    name: "UPERFECT",
    slug: "uperfect",
    aliases: ["uperfect-monitor", "uperfectmonitor", "uperfect-us"],
    logo: "https://logo.clearbit.com/uperfect.com",
    website: "https://www.uperfect.com",
    affiliate_url: "https://www.uperfect.com",
    country: "US",
    description: "4K OLED portable monitors, 144Hz gaming displays, dual-screen laptop extenders, and touchscreen workstation monitors.",
    coupons: [
      {
        id: "upf-deal-1",
        code: "UPERFECT30",
        discount: "$30 OFF",
        title: "$30 off 4K OLED & 144Hz Portable Gaming Monitors",
        description: "Apply verified code UPERFECT30 at checkout to save $30 on portable monitors and dual-screen extenders.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "upf-deal-2",
        code: "UPERFECT15",
        discount: "15% OFF",
        title: "15% off Dual-Screen Folding Laptop Workstation Monitors",
        description: "Get 15% instant discount on UStation dual-screen portable displays with code UPERFECT15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  },

  // 171. FOSI AUDIO (US / Global - Hi-Fi Home Audio Amplifiers & DACs)
  {
    id: 771,
    name: "Fosi Audio",
    slug: "fosi-audio",
    aliases: ["fosiaudio", "fosi", "fosi-audio-us"],
    logo: "https://logo.clearbit.com/fosiaudio.com",
    website: "https://fosiaudio.com",
    affiliate_url: "https://fosiaudio.com",
    country: "US",
    description: "Compact audiophile Class D power amplifiers, tube preamplifiers, headphone DACs, and desktop hi-fi stereo receivers.",
    coupons: [
      {
        id: "fsi-deal-1",
        code: "FOSI15",
        discount: "15% OFF",
        title: "15% off V3 Mono, ZA3 & BT20A Pro Hi-Fi Power Amplifiers",
        description: "Save 15% sitewide on Fosi Audio Class D amplifiers, tube preamps, and DACs with verified code FOSI15.",
        is_verified: true,
        expiry_date: "2026-12-31"
      },
      {
        id: "fsi-deal-2",
        code: "AUDIO10",
        discount: "10% OFF",
        title: "10% off Audiophile Desktop DAC & Tube Preamp Bundles",
        description: "Redeem code AUDIO10 at checkout for 10% off complete desktop stereo bundles plus free tracked shipping.",
        is_verified: true,
        expiry_date: "2026-12-31"
      }
    ]
  }
];

/**
 * Fast lookup map for all aliases and canonical slugs
 */
const ALIAS_LOOKUP: Record<string, RegistryStore> = {};
STORE_REGISTRY.forEach(store => {
  ALIAS_LOOKUP[store.slug.toLowerCase()] = store;
  if (store.aliases) {
    store.aliases.forEach(alias => {
      ALIAS_LOOKUP[alias.toLowerCase()] = store;
    });
  }
});

/**
 * Resolves any slug (canonical or alias) and returns populated Store & Coupon objects
 */
export function getRegisteredStore(requestedSlug: string): { store: Store; coupons: Coupon[] } | null {
  const norm = requestedSlug.toLowerCase().trim();
  const regStore = ALIAS_LOOKUP[norm];
  if (!regStore) return null;

  const logoUrl = regStore.logo || getLogoUrl(regStore.slug) || getLogoUrl(norm);

  const populatedStore: Store = {
    id: regStore.id,
    name: regStore.name,
    slug: requestedSlug, // Preserves the exact URL slug accessed
    logo: logoUrl,
    website: regStore.affiliate_url || regStore.website
  };

  const populatedCoupons: Coupon[] = regStore.coupons.map(c => {
    const affiliate = c.affiliate_url || regStore.affiliate_url || regStore.website;
    return {
      id: c.id,
      code: c.code || "",
      discount: c.discount,
      title: c.title,
      description: c.description,
      is_verified: c.is_verified,
      expiry_date: c.expiry_date || "2026-12-31",
      store: populatedStore,
      storeSlug: requestedSlug,
      affiliate_url: affiliate,
      affiliate_link: affiliate,
      affiliateLink: affiliate
    };
  });

  return {
    store: populatedStore,
    coupons: populatedCoupons
  };
}

/**
 * Returns all slugs (canonical + aliases) for Next.js generateStaticParams
 */
export function getAllRegisteredSlugs(): string[] {
  return Object.keys(ALIAS_LOOKUP);
}

/**
 * Utility to register a new store dynamically or during runtime
 */
export function registerStore(config: RegistryStore): void {
  STORE_REGISTRY.push(config);
  ALIAS_LOOKUP[config.slug.toLowerCase()] = config;
  if (config.aliases) {
    config.aliases.forEach(alias => {
      ALIAS_LOOKUP[alias.toLowerCase()] = config;
    });
  }
}

/**
 * Checks if a normal search query (without --) matches any confidential campaign store
 * in STORE_REGISTRY so it remains 100% hidden from public search & homepage.
 */
export function isSecretRegistryKeyword(rawQuery: string): boolean {
  const clean = rawQuery.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
  if (clean.length < 2) return false;
  return STORE_REGISTRY.some((reg) => {
    const cleanName = reg.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const cleanSlug = reg.slug.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (cleanName.includes(clean) || cleanSlug.includes(clean)) return true;
    if (reg.aliases) {
      return reg.aliases.some((a) => a.toLowerCase().replace(/[^a-z0-9]/g, "").includes(clean));
    }
    return false;
  });
}

/**
 * Searches all confidential stores in STORE_REGISTRY when the owner uses the `--` operator.
 * Automatically supports all current and future stores added to STORE_REGISTRY.
 */
export function searchSecretRegistryStores(secretKey: string): Store[] {
  const clean = secretKey.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
  if (!clean) return [];

  const exactSlugMatch = ALIAS_LOOKUP[secretKey.toLowerCase().trim()];
  const results: Store[] = [];
  const seenSlugs = new Set<string>();

  if (exactSlugMatch) {
    seenSlugs.add(exactSlugMatch.slug);
    results.push({
      id: 999999,
      name: exactSlugMatch.name,
      slug: exactSlugMatch.slug,
      logo: exactSlugMatch.logo || getLogoUrl(exactSlugMatch.slug),
      website: `/store/${exactSlugMatch.slug}`,
      affiliate_url: `/store/${exactSlugMatch.slug}`,
    } as Store);
  }

  STORE_REGISTRY.forEach((reg) => {
    if (seenSlugs.has(reg.slug)) return;
    const cleanName = reg.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    const cleanSlug = reg.slug.toLowerCase().replace(/[^a-z0-9]/g, "");
    const aliasMatch = reg.aliases?.some((a) =>
      a.toLowerCase().replace(/[^a-z0-9]/g, "").includes(clean)
    );
    if (cleanName.includes(clean) || cleanSlug.includes(clean) || aliasMatch) {
      seenSlugs.add(reg.slug);
      results.push({
        id: 999999,
        name: reg.name,
        slug: reg.slug,
        logo: reg.logo || getLogoUrl(reg.slug),
        website: `/store/${reg.slug}`,
        affiliate_url: `/store/${reg.slug}`,
      } as Store);
    }
  });

  return results;
}

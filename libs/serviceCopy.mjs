import { SITE_ORIGIN } from "./publicPages.mjs";

/** Published package offers. Homepage and service JSON-LD both read this list. */
export const PACKAGES = [
  {
    name: "Listing Photos",
    path: "/services/real-estate-drone-photography",
    priceCurrency: "USD",
    description: "15-20 edited photos, 48-hour delivery",
    itemOfferedName: "Listing Photos",
    price: "199.00",
  },
  {
    name: "Listing Photos + Video",
    path: "/services/real-estate-drone-photography",
    priceCurrency: "USD",
    description: "15-20 edited photos and a short edited video up to 2 min, 48-hour delivery",
    itemOfferedName: "Listing Photos + Video",
    price: "399.00",
  },
  {
    name: "Roof & Property Condition",
    path: "/services/roof-property-condition",
    priceCurrency: "USD",
    description: "$249 per structure, flat. 20-30 edited photos of one structure, 48-hour delivery. Photos only, not a licensed roof inspection.",
    itemOfferedName: "Roof & Property Condition",
    price: "249.00",
  },
  {
    name: "Construction Progress (single visit)",
    path: "/services/construction-progress",
    priceCurrency: "USD",
    description: "$350 per visit. 20-30 edited photos from repeatable GPS points plus 1 overhead overview.",
    itemOfferedName: "Construction Progress (single visit)",
    price: "350.00",
  },
  {
    name: "Construction Progress (2 visits/mo)",
    path: "/services/construction-progress",
    priceCurrency: "USD",
    description: "$650 per month for 2 visits.",
    itemOfferedName: "Construction Progress (2 visits/mo)",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: 650,
      priceCurrency: "USD",
      unitText: "month",
    },
  },
  {
    name: "Construction Progress (4 visits/mo)",
    path: "/services/construction-progress",
    priceCurrency: "USD",
    description: "$1,200 per month for 4 visits.",
    itemOfferedName: "Construction Progress (4 visits/mo)",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: 1200,
      priceCurrency: "USD",
      unitText: "month",
    },
  },
  {
    name: "Event Aerials",
    path: "/services/event-aerials",
    priceCurrency: "USD",
    description: "From $500, priced by event. Photo and video coverage.",
    itemOfferedName: "Event Aerials",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 500,
      priceCurrency: "USD",
    },
  },
  {
    name: "Mapping & 3D",
    path: "/services/mapping-3d",
    priceCurrency: "USD",
    description: "From $900, by quote.",
    itemOfferedName: "Mapping & 3D",
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: 900,
      priceCurrency: "USD",
    },
  },
];

export function offerNode(pkg) {
  const node = {
    "@type": "Offer",
    name: pkg.name,
    url: `${SITE_ORIGIN}${pkg.path}`,
    priceCurrency: pkg.priceCurrency,
    description: pkg.description,
    itemOffered: {
      "@type": "Service",
      name: pkg.itemOfferedName,
    },
  };
  if (pkg.price != null) node.price = pkg.price;
  if (pkg.priceSpecification) node.priceSpecification = pkg.priceSpecification;
  return node;
}

export const USAGE_TERMS = "Usage terms are confirmed in your quote.";

export const SERVICES = {
  "real-estate-drone-photography": {
    name: "Real Estate Drone Photography",
    serviceType: "Real Estate Drone Photography",
    lead: "SleepySquid Drones takes aerial photos and short videos of homes and commercial properties for listings in Clinton, Prince George's County, and the Maryland and Virginia suburbs of Washington, DC. Listing Photos is $199 for 15-20 edited photos delivered in 48 hours. Listing Photos + Video is $399 and adds a short edited video of up to 2 minutes. Flights are made by Lawrence Bass, an FAA Part 107 Certified pilot, and the business is insured (liability). The address is checked against FAA airspace before a date is confirmed. Travel fees may apply.",
    glance: [
      "Listing Photos: $199 per project, 15-20 edited photos, 48-hour delivery",
      "Listing Photos + Video: $399 per project, 15-20 edited photos plus a short edited video up to 2 minutes, 48-hour delivery",
      "Pilot: Lawrence Bass, FAA Part 107 Certified; insured (liability)",
      "Where: Maryland and Virginia suburbs where the airspace allows; Washington, DC only with authorization (see DC FRZ and SFRA page)",
    ],
  },
  "roof-property-condition": {
    name: "Roof and Property Condition Photos",
    serviceType: "Roof and Property Condition Photos",
    lead: "Roof and Property Condition is a set of 20-30 edited, high-resolution drone photos of one structure, for $249 per structure, delivered in 48 hours. The set covers roof planes, ridges and valleys, gutters, flashing, chimneys and vents, and all four sides, labeled N/S/E/W in a download folder. It is photos only. It is not a licensed roof inspection, damage diagnosis, claim opinion, thermal scan, or roof measurement report. Flights are made by Lawrence Bass, FAA Part 107 Certified, and the business is insured (liability).",
    glance: [
      "Price: $249 per structure, flat",
      "Includes: 20-30 edited high-resolution photos of one structure, labeled N/S/E/W, 48-hour delivery",
      "Not included: licensed roof inspection, damage diagnosis, claim opinion, thermal scan, roof measurement report",
      "Limits: multi-building properties by quote; no towers, power lines, or utility infrastructure; return visits are a separate booking",
      USAGE_TERMS,
    ],
  },
  "construction-progress": {
    name: "Construction Progress Photos",
    serviceType: "Construction Progress Photos",
    lead: "SleepySquid Drones makes repeatable aerial progress photos of construction sites in Maryland, Virginia, and Washington, DC. Each visit captures 20-30 edited photos from the same GPS points and altitudes, plus 1 overhead overview, delivered in a dated folder within 48 hours. A single visit is $350. Two visits a month is $650 per month, and four visits a month is $1,200 per month. The work is flown by Lawrence Bass, FAA Part 107 Certified, and the business is insured (liability).",
    glance: [
      "Single visit: $350 per visit",
      "2 visits per month: $650 per month",
      "4 visits per month: $1,200 per month",
      "Each visit: 20-30 edited photos from repeatable GPS points and altitudes, 1 overhead overview, dated folder within 48 hours",
      USAGE_TERMS,
    ],
  },
  "event-aerials": {
    name: "Event Aerials",
    serviceType: "Event Aerials",
    lead: "Event Aerials is aerial photo and video coverage of an outdoor event in Maryland, Virginia, or Washington, DC, flown by Lawrence Bass, an FAA Part 107 Certified pilot, and insured (liability). Pricing starts at $500 and is set by event, so the quote depends on the venue, the length of coverage, and what you want delivered. Outdoor events such as weddings, festivals, and community gatherings are the usual fit. The venue address is checked against FAA airspace before a date is confirmed.",
    glance: [
      "Price: from $500, priced by event",
      "Includes: photo and video coverage",
      "Pilot: Lawrence Bass, FAA Part 107 Certified; insured (liability)",
      "Booking: send the venue address, date, start and end times, and what you want captured",
    ],
  },
  "mapping-3d": {
    name: "Mapping and 3D",
    serviceType: "Mapping and 3D",
    lead: "Mapping and 3D is drone mapping and 3D capture of a site in Maryland, Virginia, or Washington, DC. It starts at $900 and is quoted by site. To get a quote, send the address, the approximate size of the area, and what the map or model will be used for. The quote sets out what is delivered. Flights are made by Lawrence Bass, an FAA Part 107 Certified pilot, and the business is insured (liability). The address is checked against FAA airspace before a date is confirmed.",
    glance: [
      "Price: from $900, by quote",
      "Quote needs: site address, approximate area, intended use",
      "Pilot: Lawrence Bass, FAA Part 107 Certified; insured (liability)",
      USAGE_TERMS,
    ],
  },
};

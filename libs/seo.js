import config from "@/config";
import { FAQS } from "@/libs/faqData.mjs";
import { SITE_ORIGIN } from "@/libs/publicPages.mjs";
import { PACKAGES, SERVICES, offerNode } from "@/libs/serviceCopy.mjs";

// These are all the SEO tags you can add to your pages.
// It prefills data with default title/description/OG, etc.. and you can cusotmize it for each page.
// It's already added in the root layout.js so you don't have to add it to every pages
// But I recommend to set the canonical URL for each page (export const metadata = getSEOTags({canonicalUrlRelative: "/"});)
// SEO configuration for SleepySquid Drones
export const getSEOTags = ({
  title,
  description,
  keywords,
  openGraph,
  canonicalUrlRelative,
  extraTags,
} = {}) => {
  return {
    // up to 50 characters (what does your app do for the user?) > your main should be here
    title: title || config.appName,
    // up to 160 characters (how does your app help the user?)
    description: description || config.appDescription,
    // some keywords separated by commas. by default it will be your app name
    keywords: keywords || [config.appName],
    applicationName: config.appName,
    // set a base URL prefix for other fields that require a fully qualified URL (.e.g og:image: og:image: 'https://yourdomain.com/share.png' => '/share.png')
    metadataBase: new URL(
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000/"
        : `https://${config.domainName}/`
    ),

    openGraph: {
      title: openGraph?.title || config.appName,
      description: openGraph?.description || config.appDescription,
      url: openGraph?.url || `https://${config.domainName}/`,
      siteName: openGraph?.title || config.appName,
      // If you add an opengraph-image.(jpg|jpeg|png|gif) image to the /app folder, you don't need the code below
      // images: [
      //   {
      //     url: `https://${config.domainName}/share.png`,
      //     width: 1200,
      //     height: 660,
      //   },
      // ],
      locale: "en_US",
      type: "website",
    },

    twitter: {
      title: openGraph?.title || config.appName,
      description: openGraph?.description || config.appDescription,
      // If you add an twitter-image.(jpg|jpeg|png|gif) image to the /app folder, you don't need the code below (X/Twitter cards)
      // images: [openGraph?.image || defaults.og.image],
      card: "summary_large_image",
      creator: "@lawmbass",
      site: "@lawmbass",
    },

    // If a canonical URL is given, we add it. The metadataBase will turn the relative URL into a fully qualified URL
    ...(canonicalUrlRelative && {
      alternates: { canonical: canonicalUrlRelative },
    }),

    // If you want to add extra tags, you can pass them here
    ...extraTags,
  };
};

// Sanitize string to prevent XSS attacks (but preserve domain names for URLs)
const sanitizeForJSON = (str) => {
  if (typeof str !== 'string') return str;
  // Remove HTML tags and escape dangerous characters, but preserve & in domain names
  return str.replace(/<[^>]*>/g, '').replace(/[<>"']/g, (match) => {
    const escapeMap = {
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;'
    };
    return escapeMap[match];
  });
};

// Validate URL to prevent XSS through URL injection
const sanitizeURL = (url) => {
  try {
    const parsedURL = new URL(url);
    // Only allow http and https protocols
    if (!['http:', 'https:'].includes(parsedURL.protocol)) {
      throw new Error('Invalid protocol');
    }
    return parsedURL.toString();
  } catch {
    return 'https://example.com'; // Safe fallback
  }
};

function schemaScript(data) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

function offersForPath(path) {
  return PACKAGES.filter((pkg) => pkg.path === path).map(offerNode);
}

const BUSINESS_ID = `${SITE_ORIGIN}/#business`;

// Service-area business: do not add streetAddress. No iPostal box and no residential address.
// Do not add aggregateRating or a review count.
// Future business line: add telephone only after a public number is confirmed, as a tel:+1XXXXXXXXXX link.
// Never publish a personal mobile number. The only published number is the Google Voice business line.
// Sunday is closed, so it is not listed as an open day.
export const renderSchemaTags = () => {
  const safeAppName = sanitizeForJSON(config.appName);
  const safeDomainName = sanitizeForJSON(config.domainName);
  const origin = sanitizeURL(`https://${safeDomainName}/`);
  const image = sanitizeURL(`${origin}og-image.png`);
  const logo = sanitizeURL(`${origin}icon-512.png`);
  const businessId = sanitizeURL(`${origin}#business`);
  const personId = sanitizeURL(`${origin}#lawrence`);
  const websiteId = sanitizeURL(`${origin}#website`);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: safeAppName,
        url: origin,
        description: "Drone photography and aerial video in Maryland, Virginia, and Washington, DC, based in Clinton, MD. FAA Part 107 Certified and insured (liability). Washington, DC flights by authorization only.",
        image,
        logo: {
          "@type": "ImageObject",
          url: logo,
        },
        priceRange: "$199 - $1,200+",
        serviceType: [
          "Listing Photos",
          "Listing Photos + Video",
          "Roof & Property Condition",
          "Construction Progress",
          "Event Aerials",
          "Mapping & 3D",
        ],
        areaServed: [
          {
            "@type": "City",
            name: "Clinton",
            containedInPlace: { "@type": "State", name: "Maryland" },
          },
          { "@type": "AdministrativeArea", name: "Prince George's County, Maryland" },
          { "@type": "State", name: "Maryland" },
          { "@type": "State", name: "Virginia" },
          { "@type": "City", name: "Washington, DC" },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Clinton",
          addressRegion: "MD",
          addressCountry: "US",
        },
        telephone: "+12407762568",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "10:00",
            closes: "16:00",
          },
        ],
        founder: { "@id": personId },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "SleepySquid Drones packages",
          itemListElement: PACKAGES.map(offerNode),
        },
        sameAs: [sanitizeURL("https://www.yelp.com/biz/sleepy-squid-drones-clinton")],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Lawrence Bass",
        jobTitle: "Owner and FAA Part 107 Certified remote pilot",
        worksFor: { "@id": businessId },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: "FAA Part 107 Remote Pilot Certificate",
          credentialCategory: "certificate",
          recognizedBy: {
            "@type": "GovernmentOrganization",
            name: "Federal Aviation Administration",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: origin,
        name: safeAppName,
        publisher: { "@id": businessId },
      },
    ],
  };

  return schemaScript(schemaData);
};

export function renderServiceSchema(slug) {
  const page = SERVICES[slug];
  const path = `/services/${slug}`;
  const url = sanitizeURL(`${SITE_ORIGIN}${path}`);
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.serviceType,
        description: page.lead,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed: [
          { "@type": "State", name: "Maryland" },
          { "@type": "State", name: "Virginia" },
          { "@type": "City", name: "Washington, DC" },
        ],
        offers: offersForPath(path),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
    ],
  };
  return schemaScript(schemaData);
}

export function renderFaqSchema() {
  return schemaScript({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_ORIGIN}/faq#faq`,
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });
}

export function renderAreaSchema({ path, name, description, areaServed }) {
  const url = sanitizeURL(`${SITE_ORIGIN}${path}`);
  return schemaScript({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: "Drone photography",
        description,
        url,
        provider: { "@id": BUSINESS_ID },
        areaServed,
        offers: PACKAGES.map(offerNode),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  });
}

import assert from "node:assert/strict";
import fs from "node:fs";
import { INDEXABLE_PATHS, SERVICE_NAV, SITE_ORIGIN } from "../../libs/publicPages.mjs";

const root = new URL("../../", import.meta.url);

function read(file) {
  return fs.readFileSync(new URL(file, root), "utf8");
}

function stripLineComments(source) {
  return source.replace(/^\s*\/\/.*$/gm, "");
}

/** Sentences that promise a same-day flight inside the DC FRZ. A denial does not count. */
export function sameDayFrzPromises(source) {
  return stripLineComments(source)
    .split(/[.\n;]/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => {
      if (!/same[- ]day/i.test(sentence)) return false;
      if (!/FRZ|Flight Restricted Zone/i.test(sentence)) return false;
      return !/\b(not|never|no|don'?t|do not|does not|cannot|can'?t|won'?t|will not)\b/i.test(sentence);
    });
}

const MARKETING_FILES = [
  "components/home/HeroSection.jsx",
  "components/home/PricingSection.jsx",
  "components/home/ServicesSection.jsx",
  "components/home/ContactSection.jsx",
  "components/home/BookingSection.jsx",
  "components/layout/Footer.jsx",
  "components/marketing/ServiceArticle.jsx",
  "pages/index.js",
  "pages/dc-frz-airspace.js",
  "pages/faq.js",
  "pages/areas/clinton-md.js",
  "pages/areas/prince-georges-county-md.js",
  "pages/areas/southern-maryland.js",
  "pages/services/real-estate-drone-photography.js",
  "pages/services/roof-property-condition.js",
  "pages/services/construction-progress.js",
  "pages/services/event-aerials.js",
  "pages/services/mapping-3d.js",
  "libs/seo.js",
  "libs/serviceCopy.mjs",
  "libs/faqData.mjs",
  "libs/publicPages.mjs",
  "config.js",
  "public/llms.txt",
];

const PUBLISHED_PHONE = /\b(?:\+?1[-.\s])?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/;
const BUSINESS_DISPLAY = "(240) 776-2568";
const BUSINESS_TEL = "tel:+12407762568";
const BUSINESS_E164 = "+12407762568";
const TEL_OK = new Set([
  "components/layout/Footer.jsx",
  "components/home/ContactSection.jsx",
]);
const DISPLAY_OK = new Set([
  ...TEL_OK,
  "public/llms.txt",
  "pages/areas/clinton-md.js",
  "pages/areas/southern-maryland.js",
]);
const E164_OK = new Set(["libs/seo.js"]);

function stripApprovedPhone(file, code) {
  let next = code;
  if (DISPLAY_OK.has(file)) next = next.split(BUSINESS_DISPLAY).join("");
  if (TEL_OK.has(file)) next = next.split(BUSINESS_TEL).join("");
  if (E164_OK.has(file) || TEL_OK.has(file)) next = next.split(BUSINESS_E164).join("");
  return next;
}

function pageFile(href) {
  if (href === "/") return "pages/index.js";
  return `pages${href}.js`;
}

export function assertLocalSeo() {
  const index = read("pages/index.js");
  const hero = read("components/home/HeroSection.jsx");
  const footer = read("components/layout/Footer.jsx");
  const services = read("components/home/ServicesSection.jsx");
  const pricing = read("components/home/PricingSection.jsx");
  const seo = read("libs/seo.js");
  const seoCode = stripLineComments(seo);
  const robots = read("public/robots.txt");
  const sitemap = read("public/sitemap.xml");
  const roof = read("pages/services/roof-property-condition.js");
  const listing = read("pages/services/real-estate-drone-photography.js");
  const construction = read("pages/services/construction-progress.js");
  const events = read("pages/services/event-aerials.js");
  const mapping = read("pages/services/mapping-3d.js");
  const airspace = read("pages/dc-frz-airspace.js");
  const copy = read("libs/serviceCopy.mjs");
  const faq = read("libs/faqData.mjs");

  assert.match(index, /<title>SleepySquid Drones \| Drone Photography &amp; Aerial Video in Washington, DC, MD &amp; VA<\/title>/);
  assert.match(index, /publicBookingSelection/);
  assert.match(hero, /Drone Photography &amp; Aerial Video Across Washington, DC, Maryland &amp; Virginia/);
  assert.match(hero, /Flyable Maryland &amp; Virginia suburbs, plus authorized operations in Washington, DC\./);
  assert.match(hero, /FAA Part 107 Certified &amp; Insured/);
  assert.match(hero, /insured \(liability\)/);
  assert.doesNotMatch(hero, /\$1M|Burtonsville|Certificate of Insurance/);
  assert.match(footer, /© 2026 SleepySquid/);
  assert.match(footer, /Based in Clinton, MD/);
  assert.match(footer, /\(240\) 776-2568/);
  assert.match(footer, /tel:\+12407762568/);
  assert.match(footer, /Monday to Friday 9am-6pm, Saturday 10am-4pm, Sunday closed\./);
  assert.match(footer, /insured \(liability\)/);
  assert.match(footer, /SERVICE_NAV/);
  assert.match(services, /SERVICE_NAV/);

  for (const item of SERVICE_NAV) {
    assert.equal(INDEXABLE_PATHS.includes(item.href), true, `${item.href} missing from the sitemap list`);
    if (item.href.startsWith("/services/")) {
      assert.match(pricing, new RegExp(item.href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
  }

  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, /^Disallow: \/admin$/m);
  assert.match(robots, /^Disallow: \/api$/m);
  assert.match(robots, /^Sitemap: https:\/\/drones\.sleepysquid\.com\/sitemap\.xml$/m);

  for (const href of INDEXABLE_PATHS) {
    const loc = `${SITE_ORIGIN}${href === "/" ? "/" : href}`;
    assert.match(sitemap, new RegExp(`<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>`));
    assert.equal(fs.existsSync(new URL(pageFile(href), root)), true, `${pageFile(href)} is missing`);
  }

  assert.match(seo, /tel:\+1XXXXXXXXXX/);
  assert.match(seo, /Never publish a personal mobile number/);
  assert.match(seo, /Do not add aggregateRating/);
  assert.match(seoCode, /areaServed/);
  assert.doesNotMatch(seoCode, /areaServed:\s*"United States"/);
  assert.match(seo, /priceRange: "\$199 - \$1,200\+"/);
  assert.match(seoCode, /serviceType: \[[\s\S]*"Listing Photos"[\s\S]*"Listing Photos \+ Video"[\s\S]*"Roof & Property Condition"[\s\S]*"Construction Progress"[\s\S]*"Event Aerials"[\s\S]*"Mapping & 3D"[\s\S]*\]/);
  assert.doesNotMatch(seoCode, /aggregateRating|ratingValue|ratingCount|streetAddress|tel:|iPostal|4\.9|27 reviews/i);
  assert.deepEqual(
    [...seoCode.matchAll(/telephone\s*:\s*"([^"]*)"/g)].map((match) => match[1]),
    ["+12407762568"],
  );
  assert.match(seo, /opens: "09:00"/);
  assert.match(seo, /closes: "18:00"/);
  assert.match(seo, /opens: "10:00"/);
  assert.match(seo, /closes: "16:00"/);
  assert.doesNotMatch(seoCode, /"Sunday"/);
  assert.match(seo, /addressLocality: "Clinton"/);
  assert.doesNotMatch(seoCode, /\$1M|Burtonsville|Certificate of Insurance/);

  assert.match(listing, /\$199/);
  assert.match(listing, /\$399/);
  assert.match(listing, /Best for listings/);
  assert.match(listing, /48-hour delivery/);
  assert.match(listing, /Travel within 25 miles of Clinton, MD/);
  assert.match(listing, /\{page\.lead\}/);
  assert.match(listing, /At a glance/);
  assert.match(listing, /bookingHref\('real-estate', 'listing-photos'\)/);
  assert.match(listing, /bookingHref\('aerial-media', 'listing-video'\)/);

  assert.match(roof, /\$249/);
  assert.match(roof, /Photos only — not a licensed roof inspection, damage diagnosis, claim opinion, thermal scan, or roof measurement report\./);
  assert.match(roof, /Multi-building properties by quote; no towers, power lines, or utility infrastructure; return visits are a separate booking\./);
  assert.match(roof, /Travel within 25 miles of Clinton, MD/);
  assert.match(roof, /48-hour delivery/);
  assert.match(roof, /Usage terms are confirmed in your quote\./);
  assert.match(roof, /\{page\.lead\}/);
  assert.doesNotMatch(roof, /Certificate of Insurance|\$1M|Commercial use license|Burtonsville/);
  assert.match(roof, /bookingHref\('inspection', 'roof-property-condition'\)/);

  assert.match(construction, /\$350\/visit/);
  assert.match(construction, /\$650\/mo/);
  assert.match(construction, /\$1,200\/mo/);
  assert.match(construction, /repeatable GPS points and altitudes/);
  assert.match(construction, /1 overhead overview/);
  assert.match(construction, /Dated download folder within 48 hours/);
  assert.match(construction, /Usage terms are confirmed in your quote\./);
  assert.match(construction, /\{page\.lead\}/);
  assert.doesNotMatch(construction, /Certificate of Insurance|\$1M|Commercial use license|Burtonsville/);
  assert.match(construction, /bookingHref\('inspection', 'construction-single-visit'\)/);
  assert.match(construction, /bookingHref\('inspection', 'construction-monthly-2'\)/);
  assert.match(construction, /bookingHref\('inspection', 'construction-monthly-4'\)/);

  assert.match(events, /From \$500/);
  assert.match(events, /\{page\.lead\}/);
  assert.match(events, /bookingHref\('event-coverage', 'event-aerials'\)/);
  assert.match(mapping, /From \$900/);
  assert.match(mapping, /\{page\.lead\}/);
  assert.match(mapping, /bookingHref\('mapping-surveying', 'mapping-3d'\)/);
  assert.match(copy, /insured \(liability\)/);
  assert.match(copy, /FAA Part 107 Certified/);
  assert.match(faq, /We reschedule when weather is unsafe to fly\./);
  assert.match(faq, /Usage terms are confirmed in your quote\./);
  assert.match(faq, /Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday/);
  assert.doesNotMatch(faq, /Certificate of Insurance|\$1M|commercial use license|Burtonsville|\[CONFIRM\]|\bCONFIRM\b/i);

  assert.match(airspace, /Flight Restricted Zone/);
  assert.match(airspace, /Special Flight Rules Area/);
  assert.match(airspace, /flyable Maryland and Virginia suburbs/);
  assert.match(airspace, /SleepySquid does not offer same-day flights inside the FRZ\./);
  assert.deepEqual(sameDayFrzPromises(airspace), []);

  for (const file of MARKETING_FILES) {
    const source = read(file);
    const code = stripApprovedPhone(file, stripLineComments(source));
    assert.deepEqual(sameDayFrzPromises(source), [], `${file} promises a same-day FRZ flight`);
    assert.doesNotMatch(code, /aggregateRating|ratingValue|ratingCount|streetAddress|iPostal|tel:/i, file);
    assert.equal(PUBLISHED_PHONE.test(code), false, `${file} publishes a phone number`);
    assert.doesNotMatch(code, /6651|\$1M|Burtonsville|Certificate of Insurance|commercial use license|\bhull\b/i, file);
    if (TEL_OK.has(file)) {
      assert.match(source, /\(240\) 776-2568/);
      assert.match(source, /tel:\+12407762568/);
    }
  }
}

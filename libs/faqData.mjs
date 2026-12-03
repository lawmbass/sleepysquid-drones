/** Visible FAQ copy and FAQPage JSON-LD share this list. */
export const FAQS = [
  {
    id: "cost",
    q: "How much does drone photography cost near Clinton, MD?",
    a: "SleepySquid Drones publishes its prices. Listing Photos is $199 per project (15-20 edited photos, 48-hour delivery). Listing Photos + Video is $399. Roof and Property Condition is $249 per structure. Construction Progress is $350 per visit, $650 per month for 2 visits, or $1,200 per month for 4 visits. Event Aerials starts at $500, priced by event. Mapping and 3D starts at $900, by quote. Travel fees may apply.",
  },
  {
    id: "part107",
    q: "Is SleepySquid Drones FAA Part 107 Certified?",
    a: "Yes. Lawrence Bass flies every job and is FAA Part 107 Certified. Part 107 is the FAA rule set for flying small drones for business, and it requires the pilot to hold a remote pilot certificate.",
  },
  {
    id: "insured",
    q: "Is SleepySquid Drones insured?",
    a: "Yes, the business is insured (liability).",
  },
  {
    id: "areas",
    q: "Which areas does SleepySquid Drones serve?",
    a: "SleepySquid Drones is based in Clinton, Maryland and flies in Prince George's County, Southern Maryland, and the Maryland and Virginia suburbs of Washington, DC where the airspace allows. Washington, DC itself is flown only with FAA and TSA authorization, and the date waits until that is approved.",
  },
  {
    id: "dc",
    q: "Can you fly a drone in Washington, DC?",
    a: "Only with authorization. Washington, DC sits inside the Flight Restricted Zone (FRZ), and the FAA says flying inside the 15-mile inner ring of the Special Flight Rules Area is prohibited without specific FAA authorization (FAA, DC Area Prohibited & Restricted Airspace, updated Sep 16, 2026). A routine booking does not include an FRZ flight. If a site needs authorization, it is requested ahead of time, approval is not guaranteed, and the flight date waits for it. SleepySquid does not offer same-day flights inside the FRZ. Details are on the DC FRZ and SFRA page.",
  },
  {
    id: "airspace",
    q: "How do you check airspace before a flight?",
    a: "The address is checked before any date is confirmed, because the rules depend on the exact point. Each location is classified as inside the FRZ, inside the SFRA but outside the FRZ, or in flyable suburban airspace. Where controlled airspace needs an FAA authorization, it is requested first. Customers can also check a location themselves in B4UFLY or a LAANC app.",
  },
  {
    id: "listing",
    q: "What is included in the $199 Listing Photos package?",
    a: "15-20 edited aerial photos of the property, delivered in 48 hours. Listing Photos + Video, at $399, adds a short edited video of up to 2 minutes. Add-ons such as raw files, next-day delivery, and extra travel are available on request.",
  },
  {
    id: "delivery",
    q: "How fast do I get my photos?",
    a: "Listing Photos, Listing Photos + Video, Roof and Property Condition, and Construction Progress are delivered within 48 hours. Event Aerials and Mapping and 3D delivery times are set in the quote.",
  },
  {
    id: "weather",
    q: "What if the weather is bad on the day?",
    a: "We reschedule when weather is unsafe to fly.",
  },
  {
    id: "usage",
    q: "Do I get the rights to use the photos?",
    a: "Usage terms are confirmed in your quote.",
  },
  {
    id: "roof",
    q: "Is the Roof and Property Condition package a roof inspection?",
    a: "No. It is photos only. It is not a licensed roof inspection, damage diagnosis, claim opinion, thermal scan, or roof measurement report. It gives 20-30 edited photos of one structure, labeled N/S/E/W, for $249.",
  },
  {
    id: "construction",
    q: "What does a construction progress package include?",
    a: "Each visit captures 20-30 edited photos from repeatable GPS points and altitudes, plus 1 overhead overview, delivered in a dated folder within 48 hours. Plans are $350 for a single visit, $650 per month for 2 visits, or $1,200 per month for 4 visits. Usage terms are confirmed in your quote.",
  },
  {
    id: "event",
    q: "Can you cover an event with a drone?",
    a: "Yes. Event Aerials is photo and video coverage of an outdoor event, starting at $500 and priced by event. Send the venue address, the date, the start and end times, and what you want captured. The venue's airspace is checked before a date is confirmed.",
  },
  {
    id: "booking",
    q: "What do you need from me to book?",
    a: "The property or site address, the service you want, and a preferred date and time. Booking is through the form on the site. Hours are Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday.",
  },
];

export function pickFaqs(ids) {
  return ids.map((id) => {
    const item = FAQS.find((faq) => faq.id === id);
    if (!item) throw new Error(`Unknown FAQ ${id}`);
    return item;
  });
}

import Link from 'next/link';
import { pickFaqs } from '@/libs/faqData.mjs';
import { renderAreaSchema } from '@/libs/seo';
import ServiceArticle, {
  FaqAnswers,
  PageHeading,
  PageKicker,
  PageText,
  PageTitle,
  ScopeList,
} from '@/components/marketing/ServiceArticle';

const lead = "SleepySquid Drones is based in Clinton, Maryland. Lawrence Bass flies the jobs and is FAA Part 107 Certified, and the business is insured (liability). A Clinton property can be booked as Listing Photos for $199 or Listing Photos + Video for $399, with 48-hour delivery on both. The address is checked against FAA airspace before a date is confirmed. Travel within 25 miles of Clinton, MD is the travel line on the listing and roof packages, and travel fees may apply.";

export default function ClintonMdPage() {
  return (
    <ServiceArticle
      title="Drone Photography in Clinton, MD | SleepySquid Drones"
      description="Drone photos and video for properties in Clinton, MD. Listing photos from $199. FAA Part 107 Certified, insured (liability). Airspace checked per address."
      path="/areas/clinton-md"
      schema={renderAreaSchema({
        path: '/areas/clinton-md',
        name: 'Drone photography in Clinton, MD',
        description: lead,
        areaServed: {
          '@type': 'City',
          name: 'Clinton',
          containedInPlace: { '@type': 'State', name: 'Maryland' },
        },
      })}
    >
      <PageKicker>Clinton, Maryland</PageKicker>
      <PageTitle>Drone photography in Clinton, MD</PageTitle>
      <PageText>{lead}</PageText>

      <PageHeading>Packages used for a Clinton property</PageHeading>
      <PageText>
        Listing Photos is 15-20 edited photos of the property. Listing Photos + Video adds a short edited video of up to 2 minutes. Roof and Property Condition is $249 per structure for 20-30 edited photos, labeled N/S/E/W. That set is photos only. It is not a licensed roof inspection, damage diagnosis, claim opinion, thermal scan, or roof measurement report.
      </PageText>
      <PageText>
        Construction Progress repeats 20-30 edited photos from the same GPS points and altitudes, plus 1 overhead overview, in a dated folder within 48 hours. One visit is $350. Two visits a month is $650 per month, and four visits a month is $1,200 per month. An outdoor event in or near Clinton starts at $500 and is priced by the event. Mapping and 3D starts at $900 and is quoted from the address, the approximate area, and the intended use. The quote sets out what is delivered.
      </PageText>
      <ScopeList
        items={[
          'Listing photos and video',
          'Roof and property condition photos',
          'Construction progress photos',
          'Event aerials',
          'Mapping and 3D',
        ]}
      />
      <PageText>
        <Link href="/services/real-estate-drone-photography" className="text-blue-600 underline dark:text-blue-400">Listing photos and video</Link>
        {', '}
        <Link href="/services/roof-property-condition" className="text-blue-600 underline dark:text-blue-400">roof and property condition</Link>
        {', '}
        <Link href="/services/construction-progress" className="text-blue-600 underline dark:text-blue-400">construction progress</Link>
        {', '}
        <Link href="/services/event-aerials" className="text-blue-600 underline dark:text-blue-400">event aerials</Link>
        {', and '}
        <Link href="/services/mapping-3d" className="text-blue-600 underline dark:text-blue-400">mapping and 3D</Link>
        {' are the five service pages.'}
      </PageText>

      <PageHeading>How a Clinton booking is made</PageHeading>
      <PageText>
        The booking form needs the property or site address, the service, and a preferred date and time. Hours are Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday. We reschedule when weather is unsafe to fly. Usage terms are confirmed in your quote. The business phone is (240) 776-2568.
      </PageText>
      <PageText>
        Washington, DC work is handled as an authorized operation. It is not a same-day flight on demand. SleepySquid does not offer same-day flights inside the FRZ. A Clinton address is checked from the point you send. The city name is not the classification. The guide for that check is the{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">DC FRZ and SFRA</Link>
        {' page.'}
      </PageText>
      <PageText>
        Other published area pages cover{' '}
        <Link href="/areas/prince-georges-county-md" className="text-blue-600 underline dark:text-blue-400">Prince George&apos;s County</Link>
        {' and '}
        <Link href="/areas/southern-maryland" className="text-blue-600 underline dark:text-blue-400">Southern Maryland</Link>
        . Questions that apply to every package are on the{' '}
        <Link href="/faq" className="text-blue-600 underline dark:text-blue-400">FAQ</Link>.
      </PageText>

      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['areas', 'cost', 'booking'])} />
    </ServiceArticle>
  );
}

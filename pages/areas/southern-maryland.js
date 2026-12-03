import Link from 'next/link';
import { pickFaqs } from '@/libs/faqData.mjs';
import { renderAreaSchema } from '@/libs/seo';
import ServiceArticle, {
  FaqAnswers,
  PageHeading,
  PageKicker,
  PageText,
  PageTitle,
} from '@/components/marketing/ServiceArticle';

const lead = "Southern Maryland bookings are flown by SleepySquid Drones from a base in Clinton, MD. Lawrence Bass is the pilot on every job and is FAA Part 107 Certified. The business is insured (liability). The same menu applies across the region: listing photos at $199, listing photos with video at $399, roof photos at $249 per structure, construction visits at $350, $650 a month, or $1,200 a month, outdoor events from $500, and mapping from $900 by quote. Travel fees may apply.";

export default function SouthernMarylandPage() {
  return (
    <ServiceArticle
      title="Drone Photography in Southern Maryland | SleepySquid Drones"
      description="Drone photography in Southern Maryland. Packages from $199. FAA Part 107 Certified, insured (liability). DC flights are authorized operations."
      path="/areas/southern-maryland"
      schema={renderAreaSchema({
        path: '/areas/southern-maryland',
        name: 'Drone photography in Southern Maryland',
        description: lead,
        areaServed: { '@type': 'AdministrativeArea', name: 'Southern Maryland' },
      })}
    >
      <PageKicker>Southern Maryland</PageKicker>
      <PageTitle>Drone photography in Southern Maryland</PageTitle>
      <PageText>{lead}</PageText>

      <PageHeading>Ask for a quote with the site, not a town list</PageHeading>
      <PageText>
        This page does not name extra towns or counties. If the address is in Southern Maryland, send that address. Listing delivery is 48 hours for 15-20 edited photos, and the video version keeps that window while adding up to 2 minutes of edited video. A roof request is one structure unless the quote says otherwise, and the photos are not a licensed inspection.
      </PageText>
      <PageText>
        Construction coverage is a repeatable pass: 20-30 edited frames, the same points and altitudes, and 1 overhead overview, filed by date within 48 hours. Choose a single visit or a month of two or four visits. For an outdoor event, the quote starts from $500 once the venue, the date, and the start and end times are known. Mapping starts at $900 once the approximate area and the intended use are known. What comes back from a mapping flight is written in that quote.
      </PageText>
      <PageText>
        Open the service page that matches the job:{' '}
        <Link href="/services/real-estate-drone-photography" className="text-blue-600 underline dark:text-blue-400">listing photos</Link>
        {', '}
        <Link href="/services/roof-property-condition" className="text-blue-600 underline dark:text-blue-400">roof photos</Link>
        {', '}
        <Link href="/services/construction-progress" className="text-blue-600 underline dark:text-blue-400">construction photos</Link>
        {', '}
        <Link href="/services/event-aerials" className="text-blue-600 underline dark:text-blue-400">event coverage</Link>
        {', and '}
        <Link href="/services/mapping-3d" className="text-blue-600 underline dark:text-blue-400">mapping</Link>
        .
      </PageText>

      <PageHeading>Region rules that are already on the site</PageHeading>
      <PageText>
        Hours stay Monday to Friday 9am-6pm and Saturday 10am-4pm, with Sunday closed. We reschedule when weather is unsafe to fly. Usage terms are confirmed in your quote. Calling is fine on the published business number, (240) 776-2568, and the booking form is on the homepage.
      </PageText>
      <PageText>
        Washington, DC is a different kind of flight. It is an authorized operation, and it is not available as a same-day request. SleepySquid does not offer same-day flights inside the FRZ. Southern Maryland is not labeled here as inside or outside that airspace. Each address is classified on its own. Use the{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">DC FRZ and SFRA</Link>
        {' page when the site is closer to Washington, DC.'}
      </PageText>
      <PageText>
        Clinton has its own page at{' '}
        <Link href="/areas/clinton-md" className="text-blue-600 underline dark:text-blue-400">drone photography in Clinton, MD</Link>
        , and the county page is{' '}
        <Link href="/areas/prince-georges-county-md" className="text-blue-600 underline dark:text-blue-400">Prince George&apos;s County</Link>
        . Shared answers live on the{' '}
        <Link href="/faq" className="text-blue-600 underline dark:text-blue-400">FAQ</Link>.
      </PageText>

      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['dc', 'weather', 'usage'])} />
    </ServiceArticle>
  );
}

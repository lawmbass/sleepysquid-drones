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

const lead = "Prince George's County is one place SleepySquid Drones flies when the airspace at the address allows it. Lawrence Bass, FAA Part 107 Certified, flies each job, and the business is insured (liability). Published prices are $199 and $399 for listing photos, $249 for a roof set, $350, $650, or $1,200 for construction, events from $500, and mapping from $900. The address is checked before a date is confirmed.";

export default function PrinceGeorgesCountyPage() {
  return (
    <ServiceArticle
      title="Drone Photography in Prince George's County, MD | SleepySquid Drones"
      description="Drone photography in Prince George's County, Maryland, where the airspace allows. Published package prices. FAA Part 107 Certified, insured (liability)."
      path="/areas/prince-georges-county-md"
      schema={renderAreaSchema({
        path: '/areas/prince-georges-county-md',
        name: "Drone photography in Prince George's County, MD",
        description: lead,
        areaServed: {
          '@type': 'AdministrativeArea',
          name: "Prince George's County, Maryland",
        },
      })}
    >
      <PageKicker>Prince George&apos;s County, Maryland</PageKicker>
      <PageTitle>Drone photography in Prince George&apos;s County, MD</PageTitle>
      <PageText>{lead}</PageText>

      <PageHeading>What a county job usually is</PageHeading>
      <PageText>
        Listing work for a home or a commercial building is 15-20 edited photos, delivered in 48 hours. The video add-on is a short edited clip of up to 2 minutes, still on the 48-hour clock. A roof set is 20-30 edited photos of one structure, with the sides labeled N/S/E/W. It stays photos only, and it is not a licensed roof inspection.
      </PageText>
      <PageText>
        A construction site in the county can be visited once, twice a month, or four times a month. Each visit keeps the same GPS points and altitudes and adds 1 overhead overview. The files go in a dated folder within 48 hours. An outdoor gathering is quoted from the venue, the clock times, and the shots you want. A map or 3D capture is quoted from the site address, the approximate size, and the use you have in mind. File formats are not listed here. The quote is where delivery contents are written down.
      </PageText>
      <PageText>
        Read the matching page before you book:{' '}
        <Link href="/services/real-estate-drone-photography" className="text-blue-600 underline dark:text-blue-400">real estate drone photography</Link>
        {', '}
        <Link href="/services/roof-property-condition" className="text-blue-600 underline dark:text-blue-400">roof and property condition</Link>
        {', '}
        <Link href="/services/construction-progress" className="text-blue-600 underline dark:text-blue-400">construction progress</Link>
        {', '}
        <Link href="/services/event-aerials" className="text-blue-600 underline dark:text-blue-400">event aerials</Link>
        {', or '}
        <Link href="/services/mapping-3d" className="text-blue-600 underline dark:text-blue-400">mapping and 3D</Link>
        .
      </PageText>

      <PageHeading>Scheduling inside the county</PageHeading>
      <PageText>
        SleepySquid Drones is based in Clinton, MD, and county addresses are still checked one by one. Travel fees may apply. The desk hours are Monday through Friday, 9am to 6pm, and Saturday, 10am to 4pm. Sunday is closed. We reschedule when weather is unsafe to fly. Usage terms are confirmed in your quote.
      </PageText>
      <PageText>
        Flights over the line into Washington, DC are authorized operations. They are not sold as same-day trips. SleepySquid does not offer same-day flights inside the FRZ. Nothing on this page sorts Prince George&apos;s County into a restricted ring or out of one. The{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">DC FRZ and SFRA</Link>
        {' page is the customer guide for that check.'}
      </PageText>
      <PageText>
        The city page is{' '}
        <Link href="/areas/clinton-md" className="text-blue-600 underline dark:text-blue-400">Clinton, MD</Link>
        . The wider region is{' '}
        <Link href="/areas/southern-maryland" className="text-blue-600 underline dark:text-blue-400">Southern Maryland</Link>
        . Package questions that are not specific to the county are collected on the{' '}
        <Link href="/faq" className="text-blue-600 underline dark:text-blue-400">FAQ</Link>.
      </PageText>

      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['part107', 'airspace', 'delivery'])} />
    </ServiceArticle>
  );
}

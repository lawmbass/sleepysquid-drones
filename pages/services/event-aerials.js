import Link from 'next/link';
import { bookingHref } from '@/libs/manualBooking';
import { pickFaqs } from '@/libs/faqData.mjs';
import { SERVICES } from '@/libs/serviceCopy.mjs';
import { renderServiceSchema } from '@/libs/seo';
import ServiceArticle, {
  FaqAnswers,
  PageHeading,
  PageKicker,
  PageText,
  PageTitle,
  PriceRow,
  ScopeList,
  ServicePhoto,
} from '@/components/marketing/ServiceArticle';

const page = SERVICES['event-aerials'];

export default function EventAerialsPage() {
  return (
    <ServiceArticle
      title="Event Aerials in Washington, DC, MD & VA | SleepySquid Drones"
      description="Aerial photo and video coverage of outdoor events in Maryland, Virginia, and Washington, DC. From $500, priced by event. FAA Part 107 Certified."
      path="/services/event-aerials"
      schema={renderServiceSchema('event-aerials')}
    >
      <PageKicker>Washington, DC, Maryland, and Virginia</PageKicker>
      <PageTitle>Event Aerials</PageTitle>
      <PageText>{page.lead}</PageText>
      <PageHeading>At a glance</PageHeading>
      <ScopeList items={page.glance} />
      <ServicePhoto src="/images/service-events.jpg" alt="Aerial photo of an outdoor gathering" />
      <PriceRow
        name="Event coverage"
        price="From $500"
        detail="Priced by event."
        href={bookingHref('event-coverage', 'event-aerials')}
        cta="Book Event Aerials"
      />
      <PageHeading>What is included</PageHeading>
      <ScopeList items={['Photo and video coverage', 'Priced by event']} />
      <PageHeading>Scheduling</PageHeading>
      <PageText>
        Send the venue address, the date, the start and end times, and what you want captured. The quote sets the delivery time. Travel fees may apply. Hours for booking questions are Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday.
      </PageText>
      <PageText>
        We reschedule when weather is unsafe to fly. Usage terms are confirmed in your quote. A venue in Washington, DC is an authorized operation, not a same-day flight on demand. SleepySquid does not offer same-day flights inside the FRZ.{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        .
      </PageText>
      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['event', 'delivery', 'dc'])} />
    </ServiceArticle>
  );
}

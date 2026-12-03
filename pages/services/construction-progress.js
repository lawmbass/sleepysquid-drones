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

const page = SERVICES['construction-progress'];

export default function ConstructionProgressPage() {
  return (
    <ServiceArticle
      title="Construction Progress Photos in Washington, DC, MD & VA | SleepySquid Drones"
      description="Construction progress photos in the DMV. $350 per visit, $650 per month for 2 visits, or $1,200 per month for 4 visits."
      path="/services/construction-progress"
      schema={renderServiceSchema('construction-progress')}
    >
      <PageKicker>Washington, DC, Maryland, and Virginia</PageKicker>
      <PageTitle>Construction Progress Photos</PageTitle>
      <PageText>{page.lead}</PageText>
      <PageHeading>At a glance</PageHeading>
      <ScopeList items={page.glance} />
      <ServicePhoto src="/images/construction-complex-progress-aerial.jpg" alt="Aerial photo of a construction site" />

      <PriceRow
        name="Single visit"
        price="$350/visit"
        href={bookingHref('inspection', 'construction-single-visit')}
        cta="Book a visit"
      />
      <PriceRow
        name="2 visits/mo"
        price="$650/mo"
        href={bookingHref('inspection', 'construction-monthly-2')}
        cta="Book 2 visits/mo"
      />
      <PriceRow
        name="4 visits/mo"
        price="$1,200/mo"
        href={bookingHref('inspection', 'construction-monthly-4')}
        cta="Book 4 visits/mo"
      />

      <PageHeading>What is included</PageHeading>
      <ScopeList
        items={[
          '20–30 edited photos per visit from repeatable GPS points and altitudes',
          '1 overhead overview',
          'Dated download folder within 48 hours',
          'Usage terms are confirmed in your quote.',
        ]}
      />
      <PageText>
        The site address is checked before a date is confirmed. Washington, DC flights are authorized operations, and SleepySquid does not offer same-day flights inside the FRZ.{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        .
      </PageText>
      <PageText>We reschedule when weather is unsafe to fly. Hours are Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday.</PageText>
      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['construction', 'delivery', 'insured'])} />
    </ServiceArticle>
  );
}

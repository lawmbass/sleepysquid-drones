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
  PlainNote,
  PriceRow,
  ScopeList,
  ServicePhoto,
} from '@/components/marketing/ServiceArticle';

const page = SERVICES['roof-property-condition'];

export default function RoofPropertyConditionPage() {
  return (
    <ServiceArticle
      title="Roof & Property Condition Photos in the DMV | SleepySquid Drones"
      description="Roof and property condition photos, $249 per structure, flat. 20–30 edited photos, 48-hour delivery. Photos only, not a licensed roof inspection."
      path="/services/roof-property-condition"
      schema={renderServiceSchema('roof-property-condition')}
    >
      <PageKicker>Washington, DC, Maryland, and Virginia</PageKicker>
      <PageTitle>Roof and Property Condition Photos</PageTitle>
      <PageText>{page.lead}</PageText>
      <PageHeading>At a glance</PageHeading>
      <ScopeList items={page.glance} />
      <ServicePhoto src="/images/service-inspection.jpg" alt="Aerial photo of a house roof and yard" />

      <PriceRow
        name="One structure"
        price="$249"
        detail="Per structure, flat. 48-hour delivery."
        href={bookingHref('inspection', 'roof-property-condition')}
        cta="Book Roof & Property Condition"
      />

      <PageHeading>What is included</PageHeading>
      <ScopeList
        items={[
          '20–30 edited high-resolution photos of one structure',
          'Roof planes, ridges/valleys, gutters, flashing, chimneys/vents, and four-side elevations',
          'Labeled N/S/E/W in a download folder',
          '48-hour delivery',
          'Travel within 25 miles of Clinton, MD',
          'Usage terms are confirmed in your quote.',
        ]}
      />

      <PlainNote>
        <PageText>Photos only — not a licensed roof inspection, damage diagnosis, claim opinion, thermal scan, or roof measurement report.</PageText>
        <PageText>Multi-building properties by quote; no towers, power lines, or utility infrastructure; return visits are a separate booking.</PageText>
        <PageText>Add-ons (raw files, next-day delivery, short video, extra travel) on request.</PageText>
      </PlainNote>
      <PageText>
        Airspace is checked separately from the drive. Washington, DC flights are authorized operations, and SleepySquid does not offer same-day flights inside the FRZ.{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        .
      </PageText>
      <PageText>We reschedule when weather is unsafe to fly.</PageText>
      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['roof', 'delivery', 'insured'])} />
    </ServiceArticle>
  );
}

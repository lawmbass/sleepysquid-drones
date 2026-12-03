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

const page = SERVICES['real-estate-drone-photography'];

export default function RealEstateDronePhotographyPage() {
  return (
    <ServiceArticle
      title="Real Estate Drone Photography in Washington, DC, MD & VA | SleepySquid Drones"
      description="Drone listing photos for $199 and photos with video for $399. FAA Part 107 Certified, insured (liability). 48-hour delivery. Maryland, Virginia, and DC by authorization."
      path="/services/real-estate-drone-photography"
      schema={renderServiceSchema('real-estate-drone-photography')}
    >
      <PageKicker>Washington, DC, Maryland, and Virginia</PageKicker>
      <PageTitle>Real Estate Drone Photography</PageTitle>
      <PageText>{page.lead}</PageText>
      <PageHeading>At a glance</PageHeading>
      <ScopeList items={page.glance} />
      <ServicePhoto src="/images/service-real-estate.jpg" alt="Aerial photo of a residential property" />

      <PriceRow
        name="Listing Photos"
        price="$199"
        detail="48-hour delivery."
        href={bookingHref('real-estate', 'listing-photos')}
        cta="Book Listing Photos"
      />
      <PriceRow
        name="Listing Photos + Video"
        price="$399"
        detail="Best for listings. 48-hour delivery."
        href={bookingHref('aerial-media', 'listing-video')}
        cta="Book Listing Photos + Video"
      />

      <PageHeading>What is included</PageHeading>
      <ScopeList
        items={[
          '15-20 edited photos',
          'Short edited video up to 2 min on Listing Photos + Video',
          '48-hour delivery',
          'Travel within 25 miles of Clinton, MD',
        ]}
      />
      <PageText>
        Airspace is checked separately from the drive. Washington, DC flights are authorized operations, and SleepySquid does not offer same-day flights inside the FRZ.{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        .
      </PageText>
      <PageText>We reschedule when weather is unsafe to fly. Usage terms are confirmed in your quote.</PageText>
      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['listing', 'delivery', 'dc'])} />
    </ServiceArticle>
  );
}

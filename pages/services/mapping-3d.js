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

const page = SERVICES['mapping-3d'];

export default function Mapping3dPage() {
  return (
    <ServiceArticle
      title="Mapping & 3D in Washington, DC, MD & VA | SleepySquid Drones"
      description="Drone mapping and 3D capture in Maryland, Virginia, and Washington, DC. From $900, by quote. FAA Part 107 Certified, insured (liability)."
      path="/services/mapping-3d"
      schema={renderServiceSchema('mapping-3d')}
    >
      <PageKicker>Washington, DC, Maryland, and Virginia</PageKicker>
      <PageTitle>Mapping and 3D</PageTitle>
      <PageText>{page.lead}</PageText>
      <PageHeading>At a glance</PageHeading>
      <ScopeList items={page.glance} />
      <ServicePhoto src="/images/service-mapping.jpg" alt="Aerial photo of land and roads" />
      <PriceRow
        name="Mapping and 3D"
        price="From $900"
        detail="By quote."
        href={bookingHref('mapping-surveying', 'mapping-3d')}
        cta="Book Mapping & 3D"
      />
      <PageHeading>What a quote needs</PageHeading>
      <ScopeList items={['Site address', 'Approximate area', 'What the map or model will be used for']} />
      <PageText>
        The quote sets out what is delivered and when. This page does not list file formats. Travel fees may apply. Hours are Monday to Friday 9am-6pm and Saturday 10am-4pm, closed Sunday.
      </PageText>
      <PageText>
        We reschedule when weather is unsafe to fly. The address is checked against FAA airspace before a date is confirmed. Washington, DC work is an authorized operation, and SleepySquid does not offer same-day flights inside the FRZ.{' '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        .
      </PageText>
      <PageHeading>FAQ</PageHeading>
      <FaqAnswers items={pickFaqs(['cost', 'delivery', 'insured'])} />
    </ServiceArticle>
  );
}

import Link from 'next/link';
import { FAQS } from '@/libs/faqData.mjs';
import { renderFaqSchema } from '@/libs/seo';
import ServiceArticle, { FaqPageList, PageText, PageTitle } from '@/components/marketing/ServiceArticle';

export default function FaqPage() {
  return (
    <ServiceArticle
      title="Drone Photography FAQ: Cost, Part 107, Insurance, DC Airspace | SleepySquid Drones"
      description="Answers on drone photography cost near Clinton, MD, FAA Part 107, insurance, DC airspace, delivery time, and what each package includes."
      path="/faq"
      schema={renderFaqSchema()}
    >
      <PageTitle>Drone photography questions</PageTitle>
      <PageText>
        <Link href="/#booking" className="text-blue-600 underline dark:text-blue-400">
          Book a service
        </Link>
        {' or read the '}
        <Link href="/dc-frz-airspace" className="text-blue-600 underline dark:text-blue-400">
          DC FRZ and SFRA
        </Link>
        {' page.'}
      </PageText>
      <FaqPageList items={FAQS} />
    </ServiceArticle>
  );
}

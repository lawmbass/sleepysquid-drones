import Head from "next/head";
import Layout from "@/components/layout/Layout";
import { PageHeading, PageText, PageTitle } from "@/components/marketing/ServiceArticle";

const linkClass = "text-blue-600 underline dark:text-blue-400";

export default function Privacy() {
  return (
    <Layout>
      <Head>
        <title>Privacy Policy | SleepySquid Drones</title>
        <meta name="description" content="How SleepySquid Drones collects, uses, and shares information." />
      </Head>
      <article className="bg-white dark:bg-gray-900">
        <div className="container mx-auto max-w-3xl px-4 md:px-6 pb-20 pt-28 md:pt-32">
          <PageTitle>Privacy Policy</PageTitle>
          <p className="mb-6 leading-relaxed text-gray-700 dark:text-gray-300">Effective date: December 29, 2026</p>
          <PageText>
            {`This Privacy Policy explains how SleepySquid LLC ("we," "us"), which operates SleepySquid Drones at drones.sleepysquid.com, collects, uses, and shares information. Contact: `}
            <a href="mailto:support@sleepysquid.com" className={linkClass}>support@sleepysquid.com</a>.
          </PageText>

          <PageHeading>Information you give us</PageHeading>
          <PageText><strong>Booking requests.</strong> When you request a booking, we receive the service and package you choose, your preferred date and time, the project location, any details you add, and your name, email address, and phone number. We store the request with the IP address and browser information sent with it, and we email you a confirmation.</PageText>
          <PageText><strong>Contact form.</strong> When you send the contact form, we receive your name, email address, subject, and message, along with the IP address and browser information sent with it. We email the message to ourselves so we can reply.</PageText>
          <PageText><strong>Accounts.</strong> You can create an account with your name, email address, and a password, or sign in with Google. If you sign in with Google, we receive your Google account email, name, and profile image. If you have an account, you can also save profile details such as phone, company, bio, location, and website.</PageText>
          <PageText><strong>Referrals.</strong> If you take part in our referral program, we keep your name, email address, referral code, and any phone number or note you provide, along with records of referrals and payouts.</PageText>
          <PageText><strong>Invoices.</strong> If we invoice you, payment is handled through Stripe. The booking and contact forms on this site do not ask for card details.</PageText>

          <PageHeading>Analytics, cookies, and browser storage</PageHeading>
          <PageText>{`We use Vercel Web Analytics to count page views and visits. It records the page address, the referring site, the time of the visit, approximate location (country, region, and city), and device, operating system, and browser type. It doesn't use third-party cookies. Vercel counts visitors with a hash made from the request and discards that session data after 24 hours. We use these statistics only to understand overall use of the site. We do not use advertising tools on the site.`}</PageText>
          <PageText>The site uses cookies to keep you signed in to an account. If you arrive through a referral link, we store the referral code in a cookie for 30 days. Your browser also stores your light or dark theme choice. We do not run Vercel Web Analytics on sign-in, account, or admin pages, and we remove query details from page addresses before they are sent. The site does not respond to browser Do Not Track signals.</PageText>

          <PageHeading>How we use information</PageHeading>
          <PageText>{`We use this information to respond to messages, schedule and provide drone services, manage bookings and accounts, send booking, invoice, referral, and account emails, prevent spam and abuse, and keep business records. We don't sell your information or share it for marketing.`}</PageText>

          <PageHeading>Service providers</PageHeading>
          <PageText>We use service providers to run the site: Vercel (hosting and page-view analytics), Supabase (database for bookings and accounts), Mailgun (email delivery), Google (reCAPTCHA bot checks on our forms, address lookup for bookings, and Google sign-in), and Stripe (invoices and payments). They process information to provide these services. We may also disclose information if required by law.</PageText>

          <PageHeading>Your choices</PageHeading>
          <PageText>
            To ask about, correct, or delete your information, email{" "}
            <a href="mailto:support@sleepysquid.com" className={linkClass}>support@sleepysquid.com</a>.
          </PageText>

          <PageHeading>Changes</PageHeading>
          <PageText>If we change this policy, we will post the updated policy on this page and change the effective date above.</PageText>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">SleepySquid LLC · Maryland</p>
        </div>
      </article>
    </Layout>
  );
}

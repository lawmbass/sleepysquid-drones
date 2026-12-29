import '@/styles/globals.css';
import '@/styles/ai-portal.css';
import { SessionProvider } from 'next-auth/react';
import { Analytics } from '@vercel/analytics/next';
import { DarkModeProvider } from '@/components/layout/DarkModeContext';
import { beforeSendAnalytics } from '@/libs/analyticsUrl.mjs';

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  return (
    <SessionProvider session={session}>
      <DarkModeProvider>
        <Component {...pageProps} />
        <Analytics beforeSend={beforeSendAnalytics} />
      </DarkModeProvider>
    </SessionProvider>
  );
} 
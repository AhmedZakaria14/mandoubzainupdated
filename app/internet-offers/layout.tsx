import type { Metadata } from 'next';
import { PHONE_NUMBER } from '@/lib/config';

const description = `قارن باقات الإنترنت المنزلي 5G والألياف البصرية وتواصل على ${PHONE_NUMBER} للاستفسار عن التغطية والتأسيس في السعودية.`;

export const metadata: Metadata = {
  title: 'عروض الإنترنت المنزلي 5G والفايبر',
  description,
  alternates: {
    canonical: 'https://www.zain5gsaudi.com/internet-offers',
  },
  openGraph: {
    url: 'https://www.zain5gsaudi.com/internet-offers',
    title: 'عروض الإنترنت المنزلي 5G والفايبر',
    description,
  },
};

export default function InternetOffersLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

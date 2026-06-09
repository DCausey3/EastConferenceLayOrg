import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { AnalyticsTracker } from '@/components/AnalyticsTracker'
// import { EventAnnouncementModal } from '@/components/EventModal'
import { ScrollToTop } from '@/components/ScrollToTop'

export const metadata: Metadata = {
    title: 'East Conference Lay Organization | AME Church 11th Episcopal District',
    description: 'Supporting lay members of the 11th Episcopal District AME Church.',
    icons: { icon: '/favicon.ico' },
    openGraph: {
        title: 'East Conference Lay Organization | AME Church 11th Episcopal District',
        description: 'Supporting lay members of the 11th Episcopal District AME Church.',
        type: 'website',
        url: 'https://eastconferencelay.org',
        siteName: 'East Conference Lay Organization',
        images: [
            {
                url: 'https://eastconferencelay.org/ECLLogo.png',
                width: 200,
                height: 200,
                alt: 'East Conference Lay Organization Logo',
            }
        ],
    },

}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <head>
            <Script
                src="https://www.googletagmanager.com/gtag/js?id=G-Y35RBGHLEV"
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">{`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-Y35RBGHLEV');
                `}</Script>
            <Script src="https://js.stripe.com/v3/buy-button.js" strategy="lazyOnload" />
        </head>
        <body>
        <AnalyticsTracker />
        <Header />
        {/*<EventAnnouncementModal />*/}
        <ScrollToTop />
        <main className="min-h-screen">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    )
}
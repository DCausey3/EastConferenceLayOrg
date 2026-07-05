import { Contact } from '@/components/Contact';

export const metadata = {
    title: 'Contact Us | East Conference Lay Organization',
    description: 'Contact the East Conference Lay Organization for questions, event submissions, or partnership inquiries.',
    openGraph: {
        title: 'Contact Us | East Conference Lay Organization',
        description: 'Contact the East Conference Lay Organization for questions and inquiries.',
        type: 'website',
        url: 'https://eastconferencelay.org/contact',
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

export default function ContactPage() {
    return <Contact />;
}


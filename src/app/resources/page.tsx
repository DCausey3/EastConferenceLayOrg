import { Resources } from '@/components/Resources';

export const metadata = {
    title: 'Resources | East Conference Lay Organization',
    description: 'Important resources, documents, and links for the East Conference Lay Organization members.',
    openGraph: {
        title: 'Resources | East Conference Lay Organization',
        description: 'Resources and documents for East Conference members.',
        type: 'website',
        url: 'https://eastconferencelay.org/resources',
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

export default function ResourcesPage() {
    return <Resources />;
}


import { Constitution } from '@/page-components/Constitution';

export const metadata = {
    title: 'Constitution & By-Laws | East Conference Lay Organization',
    description: 'Official Constitution and By-Laws of the East Conference Lay Organization governing the 11th Episcopal District.',
    openGraph: {
        title: 'Constitution & By-Laws | East Conference',
        description: 'Official Constitution and By-Laws of the East Conference Lay Organization.',
        type: 'website',
        url: 'https://eastconferencelay.org/constitution',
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

export default function ConstitutionPage() {
  return <Constitution />;
}


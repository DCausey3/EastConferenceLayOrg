'use client';
import { SuwanneeNorthDistrict } from '@/page-components/SNDistrict';

export const metadata = {
    title: 'Suwannee-North District | East Conference Lay Organization',
    description: 'Suwannee-North District of the East Conference Lay Organization serving North Florida counties. Church directory, leadership, and events.',
    openGraph: {
        title: 'Suwannee-North District | East Conference Lay Organization',
        description: 'Suwannee-North District serving North Florida in the East Conference Lay Organization.',
        type: 'website',
        url: 'https://eastconferencelay.org/suwanneenorth',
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

export default function SuwanneeNorthPage() {
  return <SuwanneeNorthDistrict />;
}


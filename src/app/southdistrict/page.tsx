'use client';
import { SouthDistrict } from '@/page-components/SouthDistrict';

export const metadata = {
    title: 'South District | East Conference Lay Organization',
    description: 'South District of the East Conference Lay Organization serving South Florida counties. Church directory, leadership, and events.',
    openGraph: {
        title: 'South District | East Conference Lay Organization',
        description: 'South District serving South Florida in the East Conference Lay Organization.',
        type: 'website',
        url: 'https://eastconferencelay.org/southdistrict',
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

export default function SouthDistrictPage() {
  return <SouthDistrict />;
}


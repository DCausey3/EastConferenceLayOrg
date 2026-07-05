import { DistrictsLanding } from '@/components/DistrictsLanding';

export const metadata = {
    title: 'All Districts | East Conference Lay Organization',
    description: 'Explore Alachua-Central, Suwannee-North, and South districts in the East Conference Lay Organization serving 17 North Florida counties.',
    openGraph: {
        title: 'Districts | East Conference Lay Organization',
        description: 'Explore all East Conference districts: Alachua-Central, Suwannee-North, and South in North Florida.',
        type: 'website',
        url: 'https://eastconferencelay.org/alldistricts',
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

export default function AllDistrictsPage() {
  return <DistrictsLanding />;
}


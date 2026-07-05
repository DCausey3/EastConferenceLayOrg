import { ChurchMission } from '@/page-components/ChurchMission';

export const metadata = {
    title: 'Church Mission | East Conference Lay Organization',
    description: 'The mission and 14 objectives of the AME Church Lay Organization from the official constitution. Serving communities through faith, fellowship, and service.',
    openGraph: {
        title: 'Lay Organization Mission | East Conference',
        description: 'The official mission and 14 objectives of the AME Church Lay Organization serving the 11th Episcopal District.',
        type: 'website',
        url: 'https://eastconferencelay.org/mission',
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

export default function MissionPage() {
  return <ChurchMission />;
}


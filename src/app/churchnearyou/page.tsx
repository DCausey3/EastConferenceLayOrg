import { EastConferenceChurchs } from '@/page-components/EastConferenceChurchs';

export const metadata = {
    title: 'Churches Near You | East Conference Lay Organization',
    description: 'Find AME churches near you in the East Conference serving 17 North Florida counties.',
    openGraph: {
        title: 'Churches Near You | East Conference',
        description: 'Find AME churches in the East Conference of North Florida.',
        type: 'website',
        url: 'https://eastconferencelay.org/churchnearyou',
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

export default function ChurchNearYouPage() {
  return <EastConferenceChurchs />;
}


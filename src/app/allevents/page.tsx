import { AllEvents } from '@/components/AllEvents';

export const metadata = {
    title: 'All Events | East Conference Lay Organization',
    description: 'Browse the East Conference Lay Organization archive of Conference, District, and Episcopal events.',
    openGraph: {
        title: 'Events | East Conference Lay Organization',
        description: 'Browse past events from the East Conference, Districts, and Episcopal District.',
        type: 'website',
        url: 'https://eastconferencelay.org/allevents',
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

export default function AllEventsPage() {
  return (
      <>
          <AllEvents />
      </>
  );
}

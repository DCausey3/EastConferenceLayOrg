import { Registrations } from '@/components/Registrations';

export const metadata = {
    title: 'Registration Updates | East Conference Lay Organization',
    description: 'Check current event registration availability for the East Conference Lay Organization.',
    openGraph: {
        title: 'Registration Updates | East Conference Lay Organization',
        description: 'Check current event registration availability for the East Conference Lay Organization.',
        type: 'website',
        url: 'https://eastconferencelay.org/registration',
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

export default function RegistrationPage() {
  return <Registrations />;
}


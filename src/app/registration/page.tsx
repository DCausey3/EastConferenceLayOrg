import { Registrations } from '@/components/Registrations';

export const metadata = {
    title: 'Registration | East Conference Lay Organization',
    description: 'Register for East Conference events, conventions, and district meetings.',
    openGraph: {
        title: 'Registration | East Conference Lay Organization',
        description: 'Register for East Conference events and gatherings.',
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


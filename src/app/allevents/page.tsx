import { AllEvents } from '@/components/AllEvents';
import Script from 'next/script';

export const metadata = {
    title: 'All Events | East Conference Lay Organization',
    description: 'View all 2026 East Conference, District, and Episcopal events including the Investiture Celebration, Lay Convention, and district meetings. Plan your calendar.',
    openGraph: {
        title: 'Events | East Conference Lay Organization',
        description: 'View all 2026 East Conference, District, and Episcopal events with dates, locations, and registration information.',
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

const eventSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "2026 East Conference Lay Organization Events",
    "description": "All upcoming events for the East Conference Lay Organization including conferences, district meetings, and special celebrations.",
    "url": "https://eastconferencelay.org/allevents",
    "mainEntity": [
        {
            "@type": "Event",
            "name": "Investiture Celebration — Bishop Marvin Clyde Zanders, II",
            "description": "The 11th Episcopal District presents the Investiture Celebration honoring Bishop Marvin Clyde Zanders, II as President of the Council of Bishops of the AME Church.",
            "startDate": "2026-06-23T19:00:00",
            "endDate": "2026-06-23T22:00:00",
            "location": {
                "@type": "Place",
                "name": "Rosen Shingle Creek",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "9939 Universal Blvd",
                    "addressLocality": "Orlando",
                    "addressRegion": "FL",
                    "postalCode": "32819",
                    "addressCountry": "US"
                }
            },
            "organizer": {
                "@type": "Organization",
                "name": "East Conference Lay Organization",
                "url": "https://eastconferencelay.org"
            }
        },
        {
            "@type": "Event",
            "name": "East Conference Convention",
            "description": "An action-packed convention filled with powerful worship, impactful training, and an exclusive fireside chat with presiding elders.",
            "startDate": "2026-03-13",
            "endDate": "2026-03-14",
            "location": {
                "@type": "Place",
                "name": "New Mt. Moriah AME Church",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "880 Melson Ave",
                    "addressLocality": "Jacksonville",
                    "addressRegion": "FL",
                    "postalCode": "32254",
                    "addressCountry": "US"
                }
            },
            "organizer": {
                "@type": "Organization",
                "name": "East Conference Lay Organization",
                "url": "https://eastconferencelay.org"
            }
        },
        {
            "@type": "Event",
            "name": "11th Episcopal District Lay Convention",
            "description": "Annual Lay Convention featuring legislation, elections, workshops, and district training.",
            "startDate": "2026-06-08",
            "endDate": "2026-06-10",
            "location": {
                "@type": "Place",
                "name": "Tallahassee, Florida",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Tallahassee",
                    "addressRegion": "FL",
                    "addressCountry": "US"
                }
            },
            "organizer": {
                "@type": "Organization",
                "name": "East Conference Lay Organization",
                "url": "https://eastconferencelay.org"
            }
        },
        {
            "@type": "Event",
            "name": "11th Episcopal District Planning Convocation",
            "description": "Strategic planning convocation for vision casting, ministry alignment, and district preparation.",
            "startDate": "2026-11-18",
            "endDate": "2026-11-20",
            "organizer": {
                "@type": "Organization",
                "name": "East Conference Lay Organization",
                "url": "https://eastconferencelay.org"
            }
        }
    ]
};

export default function AllEventsPage() {
  return (
      <>
x
          <AllEvents />
      </>
  );
}

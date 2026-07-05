'use client';
import { Gallery } from '@/page-components/Gallery';

export const metadata = {
    title: 'Gallery | East Conference Lay Organization',
    description: 'Photo gallery of East Conference Lay Organization events, leadership, and community activities.',
    openGraph: {
        title: 'Gallery | East Conference Lay Organization',
        description: 'Photo gallery of East Conference events and activities.',
        type: 'website',
        url: 'https://eastconferencelay.org/gallery',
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

export default function GalleryPage() {
  return <Gallery />;
}


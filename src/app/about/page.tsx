import { About } from '@/components/About'

export const metadata = {
    title: 'About | East Conference Lay Organization',
    description: 'Learn about the AME Church, our 11th Episcopal District history, and the mission of the East Conference Lay Organization in North Florida.',
    openGraph: {
        title: 'About East Conference Lay Organization',
        description: 'Learn about the AME Church and the East Conference Lay Organization serving 17 North Florida counties.',
        type: 'website',
        url: 'https://eastconferencelay.org/about',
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

export default function AboutPage() {
    return <About />
}
import { Hero } from '@/components/Hero'
import { RegionalPresence } from '../components/RegionalPresence'
import { Officers } from '../components/Officers'
import { Meetings } from '../components/Meetings'
import { Events } from '../components/Events'
import { DocumentCenter } from '../components/ImportantDocs'
import { Contact } from '../components/Contact'
import {EventAnnouncementModal} from "@/components/EventModal";

export const metadata = {
    title: 'East Conference Lay Organization | AME Church | 11th Episcopal District Florida',
    description: 'East Conference Lay Organization serving 17 North Florida counties. Supporting AME lay members in the 11th Episcopal District with events, leadership, and community service.',
    openGraph: {
        title: 'East Conference Lay Organization | 11th Episcopal District',
        description: 'East Conference Lay Organization serving 17 North Florida counties. Supporting AME lay members with events, leadership, and community service.',
        type: 'website',
        url: 'https://eastconferencelay.org',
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

export default function HomePage() {

    return (
        <>
            <EventAnnouncementModal />
            <Hero />
            <RegionalPresence />
            <Officers />
            <Meetings />
            <Events />
            <DocumentCenter />
            <Contact />
        </>
    )
}
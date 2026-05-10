import { Hero } from '@/components/Hero'
import { RegionalPresence } from '../components/RegionalPresence'
import { Officers } from '../components/Officers'
import { Meetings } from '../components/Meetings'
import { Events } from '../components/Events'
import { DocumentCenter } from '../components/ImportantDocs'
import { Contact } from '../components/Contact'

export default function HomePage() {
    return (
        <>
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
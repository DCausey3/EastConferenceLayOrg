import { Hero } from '@/components/Hero'
import { RegionalPresence } from '../components/RegionalPresence'
import { Officers } from '../components/Officers'
import { Meetings } from '../components/Meetings'
import { Events } from '../components/Events'
import { DocumentCenter } from '../components/ImportantDocs'
import { Contact } from '../components/Contact'

export const metadata = {
    title: 'East Conference Lay Organization | AME Church | 11th Episcopal District Florida',
    description: 'The East Conference Lay Organization serves AME churches across 17 counties in North and Northeast Florida, supporting lay members in the 11th Episcopal District.',
}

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
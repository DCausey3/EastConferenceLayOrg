import { Hero } from '@/components/Hero'
import { AdventSeason } from '@/components/AdventSeason'
import { HomeGallery } from '@/components/HomeGallery'
import { RegionalPresence } from '../components/RegionalPresence'
import { Meetings } from '../components/Meetings'
import { Events } from '../components/Events'
import { DocumentCenter } from '../components/ImportantDocs'
import { Contact } from '../components/Contact'
import { LeadershipPreview } from '@/components/LeadershipPreview'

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

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero seasonalContent={<AdventSeason />} />
      <Events />
      <HomeGallery />
      <LeadershipPreview />
      <Meetings />
      <RegionalPresence />
      <DocumentCenter />
      <Contact />
    </>
  )
}
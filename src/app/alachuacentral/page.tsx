import { AlachuaCentral } from '@/page-components/ACDistrict';
import { EldersAppreciationModal } from '@/page-components/EldersAppreciationModal';

export const metadata = {
    title: 'Alachua-Central District | East Conference Lay Organization',
    description: 'Alachua-Central District of the East Conference Lay Organization serving Alachua and Gilchrist counties in North Florida. Church directory, leadership, and events.',
    openGraph: {
        title: 'Alachua-Central District | East Conference Lay Organization',
        description: 'Alachua-Central District serving Alachua and Gilchrist counties in the East Conference Lay Organization.',
        type: 'website',
        url: 'https://eastconferencelay.org/alachuacentral',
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

export default function AlachuaCentralPage() {
    return (
        <>
            <EldersAppreciationModal />
            <AlachuaCentral />
        </>
    );
}
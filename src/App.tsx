import { BrowserRouter as Router, Routes, Route,Navigate } from "react-router-dom";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Officers } from "./components/Officers";
import { Meetings } from "./components/Meetings";
import { Events } from "./components/Events";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { DocumentCenter } from "./components/ImportantDocs";
import { Constitution } from "./pages/Constitution";
import {ChurchMission} from "./pages/ChurchMission";
import {EastConferenceChurchs} from "./pages/EastConferenceChurchs";
import DevBanner from "./components/DevBanner";
import {AlachuaCentral} from "./pages/ACDistrict";
import {SuwanneeNorthDistrict} from "./pages/SNDistrict";
import {SouthDistrict} from "./pages/SouthDistrict";
import {RegionalPresence} from "./components/RegionalPresence";
import {DistrictsLanding} from "./components/DistrictsLanding";
import {AnalyticsTracker} from "./AnalyticsTracker";
import {AllEvents} from "./components/AllEvents";
import {Registrations} from "./components/Registrations";
import {ScrollToTop} from "./components/ScrollToTop";
import {Resources} from "./components/Resources";
import {useSubdomain} from "./hooks/useSubDomain";

export default function App() {

    const { route } = useSubdomain();
    return (
        <Router>
            <AnalyticsTracker />
            <Header />
            {/*<EventAnnouncementModal />*/}
            <ScrollToTop />


            <main className="min-h-screen">
                <Routes>

                    {/* Home Page */}
                    <Route
                        path="/"
                        element={
                            route ? (
                                <Navigate to={route} replace />  // 👈 subdomain redirect
                            ) : (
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
                    />


                    {/* Separate Pages */}

                    <Route path="/constitution" element={<Constitution />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/Mission" element={<ChurchMission />} />
                    <Route path="/ChurchNearYou" element={<EastConferenceChurchs />} />
                    <Route path="/AllDistricts" element={<DistrictsLanding />} />
                    <Route path="/AlachuaCentral" element ={<AlachuaCentral />} />
                    <Route path="/SuwanneeNorth" element ={<SuwanneeNorthDistrict />} />
                    <Route path="/SouthDistrict" element={<SouthDistrict />} />
                    <Route path="/AllEvents" element={<AllEvents />} />
                    <Route path="/Registration" element={<Registrations />} />
                    <Route path="/Resources" element={<Resources /> } />
                </Routes>
            </main>

            <Footer />
        </Router>
    );
}

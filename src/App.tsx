import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Officers } from "./components/Officers";
import { Services } from "./components/Services";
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

export default function App() {


    return (
        <Router>
            <AnalyticsTracker />
            <DevBanner />
            <Header />


            <main className="min-h-screen">
                <Routes>
                    {/* Home Page */}
                    <Route
                        path="/"
                        element={
                            <>
                                <Hero />
                                <RegionalPresence />
                                <Officers />
                                <Services />
                                <Events />
                                <DocumentCenter />
                                <Contact />
                            </>
                        }
                    />

                    {/* Separate Pages */}
                    <Route path="/constitution" element={<Constitution />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/Mission" element={<ChurchMission />} />
                    <Route path="/ChurchNearYou" element={<EastConferenceChurchs />} />
                    <Route path="/AllDisctricts" element={<DistrictsLanding />} />
                    <Route path="/AlachuaCentral" element ={<AlachuaCentral />} />
                    <Route path="/SuwanneeNorth" element ={<SuwanneeNorthDistrict />} />
                    <Route path="/South" element={<SouthDistrict />} />
                </Routes>
            </main>

            <Footer />
        </Router>
    );
}

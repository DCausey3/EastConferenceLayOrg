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

export default function App() {
    return (
        <Router>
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
                </Routes>
            </main>

            <Footer />
        </Router>
    );
}

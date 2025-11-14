import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Officers } from "./components/Officers";
import { Services } from "./components/Services";
import { Events } from "./components/Events";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import {DocumentCenter} from "./components/ImportantDocs";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Officers />
        <Services />
        <Events />
          <DocumentCenter />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
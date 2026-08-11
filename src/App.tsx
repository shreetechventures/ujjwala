import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { WhatsAppButton } from "./components/layout/WhatsAppButton";
import { Hero } from "./components/sections/Hero";
import { QuickIntro } from "./components/sections/QuickIntro";
import { ServicesPreview } from "./components/sections/ServicesPreview";
import { Industries } from "./components/sections/Industries";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { About } from "./components/sections/About";
import { ServicesDetail } from "./components/sections/ServicesDetail";
import { Projects } from "./components/sections/Projects";
import { Quality } from "./components/sections/Quality";
import { Clients } from "./components/sections/Clients";
import { Careers } from "./components/sections/Careers";
import { Contact } from "./components/sections/Contact";
import { structuredData } from "./data/seoData";
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <QuickIntro />
        <ServicesPreview />
        <Industries />
        <WhyChooseUs />
        <About />
        <ServicesDetail />
        <Projects />
        <Quality />
        <Clients />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
export default App;

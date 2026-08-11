import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { WhatsAppButton } from "./components/layout/WhatsAppButton";
import { Hero } from "./components/sections/Hero";
import { QuickIntro } from "./components/sections/QuickIntro";
import { ServicesPreview } from "./components/sections/ServicesPreview";
import { Industries } from "./components/sections/Industries";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { About } from "./components/sections/About";
function App() { return <><Header /><main><Hero /><QuickIntro /><ServicesPreview /><Industries /><WhyChooseUs /><About /></main><Footer /><WhatsAppButton /></>; }
export default App;

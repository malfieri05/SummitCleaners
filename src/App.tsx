import "./App.css";
import { About } from "./components/About";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";

export default function App() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Process />
        <About />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

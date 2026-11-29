import { site } from './content/site';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Offer } from './sections/Offer';
import { Who } from './sections/Who';
import { Ecosystem } from './sections/Ecosystem';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        {site.nav.skip}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Offer />
        <Who />
        <Ecosystem />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

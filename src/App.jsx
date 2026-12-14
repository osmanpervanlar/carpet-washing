import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import ServiceArea from './components/ServiceArea';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCallBar from './components/MobileCallBar';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <About />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}

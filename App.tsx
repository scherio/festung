import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Contact from './components/Contact';
import NavigationPanel from './components/NavigationPanel';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="relative bg-[#0f172a] min-h-screen selection:bg-brand-primary selection:text-white">
      <NavigationPanel />
      <Header />
      <Hero />
      <Philosophy />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}

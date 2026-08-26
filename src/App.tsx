import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Memberships from './components/Memberships';
import Trainers from './components/Trainers';
import Schedule from './components/Schedule';
import FreeTrial from './components/FreeTrial';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Memberships />
        <Trainers />
        <Schedule />
        <FreeTrial />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

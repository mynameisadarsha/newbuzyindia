import SeoHead from '../components/SeoHead';
import Hero from '../components/Hero';
import Services from '../components/Services';
import BengaluruCoverage from '../components/BengaluruCoverage';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage() {
  return (
    <>
      <SeoHead path="/" />
      <Hero />
      <Services />
      <BengaluruCoverage />
      <Testimonials />
      <Contact />
    </>
  );
}

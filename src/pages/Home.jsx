import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Stats from '../components/home/Stats';
import ExclusiveOffers from '../components/home/ExclusiveOffers';
import FeaturedDestinations from '../components/home/FeaturedDestinations';
import StaycationSection from '../components/home/StaycationSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import ResortCollection from '../components/home/ResortCollection';
import SpecialBanner from '../components/home/SpecialBanner';
import Gallery from '../components/home/Gallery';
import FAQ from '../components/home/FAQ';
import ContactForm from '../components/home/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <ExclusiveOffers />
      <FeaturedDestinations />
      <StaycationSection />
      <WhyChooseUs />
      <Testimonials />
      <ResortCollection />
      <SpecialBanner />
      <Gallery />
      <FAQ />
      <ContactForm />
    </>
  );
}

import { useRef } from 'react';
import HeroBanner from '../components/HeroBanner';
import StarNav from '../components/StarNav';
import HomeAbout from '../components/HomeAbout';
import Footer from '../components/Footer';

export default function HomePage() {
  const aboutRef = useRef(null);

  //This page has a different nav from every other page.//
  //The scrollToAbout function is how the main image has that spatial effect.//
  function scrollToAbout(event) {
    event.preventDefault();
    aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    aboutRef.current.focus({ preventScroll: true });
  }

  return (
    <div className="home-page">
      <HeroBanner onScrollCue={scrollToAbout} />
      <StarNav />
      <main id="about" ref={aboutRef} tabIndex={-1}>
        <HomeAbout />
      </main>
      <Footer />
    </div>
  );
}

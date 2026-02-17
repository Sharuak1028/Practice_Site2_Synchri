import React from 'react';
import ClientJourney from './ClientJourney';
import ClientTestimonials from './Testimonials';
import OurTeam from './OurTeam';
import ContactUs from './ContactUs';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <ClientJourney />
      <ClientTestimonials />
      <OurTeam />
      <ContactUs />
      <Footer />
    </div>
  );
}
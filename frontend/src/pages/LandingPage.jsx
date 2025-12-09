import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Hero from '../components/landing/Hero';
import Projects from '../components/landing/Projects';
import Clients from '../components/landing/Clients';
import ContactForm from '../components/landing/ContactForm';
import Newsletter from '../components/landing/Newsletter';

const LandingPage = () => {
  return (
    <div>
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="clients">
          <Clients />
        </section>
        <section id="contact">
          <ContactForm />
        </section>
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Trust from './components/Trust';
import Technology from './components/Technology';
import Industries from './components/Industries';
import Services from './components/Services';
import Team from './components/Team';
import Publications from './components/Publications';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Trust />
        <Technology />
        <Industries />
        <Services />
        <Team />
        <Publications />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}


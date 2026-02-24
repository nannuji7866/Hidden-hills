/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Rooms } from './components/Rooms';
import { Campfire } from './components/Campfire';
import { BikeRental } from './components/BikeRental';
import { Location } from './components/Location';
import { HelpDesk } from './components/HelpDesk';
import { EnquiryForm } from './components/EnquiryForm';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Testimonials />
    <Location />
    <HelpDesk />
  </>
);

const AboutPage = () => (
  <div className="pt-20">
    <About />
    <Testimonials />
  </div>
);

const RoomsPage = () => (
  <div className="pt-20">
    <Rooms />
  </div>
);

const CampfirePage = () => (
  <div className="pt-20">
    <Campfire />
  </div>
);

const BikesPage = () => (
  <div className="pt-20">
    <BikeRental />
  </div>
);

const GalleryPage = () => (
  <div className="pt-20">
    <Gallery />
  </div>
);

const ContactPage = () => (
  <div className="pt-20">
    <EnquiryForm />
    <HelpDesk />
    <Location />
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="campfire" element={<CampfirePage />} />
          <Route path="bikes" element={<BikesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

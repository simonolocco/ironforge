import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Classes from './components/Classes';
import Trainers from './components/Trainers';
import Membership from './components/Membership';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Classes />
      <Trainers />
      <Membership />
      <Footer />
    </div>
  );
}

export default App;

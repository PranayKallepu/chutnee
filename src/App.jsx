
import './App.css'
import Hero from './components/Hero';
import { MapPin, Phone } from 'lucide-react';
import Menu from './components/Menu';
import OurStory from './components/OurStory';
import WhyChoose from './components/WhyChoose';
import BestSeller from './components/BestSeller';
import Table from './components/Table';
import Dishes from './components/Dishes';
import About from './components/About';
import Reel from './components/Reel';
import Share from './components/Share';
import OurGallery from './components/OurGallery';
import Footer from './components/Footer';

function App() {

  return (
    <>
    <div className='card p-2 text-white'>
      <ul className='flex justify-around'>
        <li className='flex'><MapPin size={20} /> 124 The Broadway, Southall, London, UB1 1QF</li>
        <li className='flex'> <Phone size={20} /> 02085711688</li>
      </ul>
    </div>
    <Hero />
    <OurStory />
    <Menu />
    <WhyChoose />
    <BestSeller />
    <Table />
    <Dishes />
    <About />
    <Reel />
    <Share />
    <OurGallery />
    <Footer />
    </>
  )
}

export default App

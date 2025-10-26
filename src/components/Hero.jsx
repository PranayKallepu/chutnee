import { ChevronRight } from "lucide-react";
import logo from "../assets/logo.png";
import MobileNav from "./MobileNav";

function Hero() {
  return (
    <section className="hero">
      <MobileNav />
      <nav className="hidden lg:flex justify-around items-center p-4">
        <img src={logo} alt="Logo" className="w-18" />
        <ul className="flex items-center gap-6 text-lg text-white">
          <li>
            <a href="#our-story">OUR STORY</a>
          </li>
          <li>
            <a href="#menu" className="nav-link">
              MENU
            </a>
          </li>
          <li>
            <a href="#afternoon-tea" className="nav-link">
              AFTERNOON TEA
            </a>
          </li>
          <li>
            <a href="#events" className="nav-link">
              EVENTS
            </a>
          </li>
          <li>
            <a href="#chutnee-family" className="nav-link">
              CHUTNEE FAMILY
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link">
              CONTACT
            </a>
          </li>
          <li className="bg-white flex items-center">
            <a href="#reservation" className="text-black p-2">
              RESERVATION
            </a>
            <ChevronRight color="#009C86" size={15} />
          </li>
        </ul>
      </nav>
      <div className="px-6 lg:px-0 mt-20 lg:relative lg:top-[188px] lg:left-[189px] text-white h-50 w-70 flex flex-col justify-between">
        <h1 className="text-3xl lg:text-4xl mb-6">WELCOME TO CHUTNEE</h1>
        <div className="text-sm flex flex-col sm:flex-row gap-3">
          <div>
            <button className='bg-[#008DC8] text-white py-2 px-4 w-full sm:w-auto'>
              VIEW MENU
              <ChevronRight className='inline ml-2' />
            </button>
          </div>
          <div className='flex justify-center'>
            <button className='bg-[#EC1D84] text-white py-2 px-4 w-full sm:w-auto'>
              BOOK A TABLE
              <ChevronRight className='inline ml-2' />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo.png";

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <div className="flex justify-between items-center p-4">
        <img src={logo} alt="Logo" className="w-16" />
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {isOpen && (
        <div className="bg-black/90 fixed inset-0 z-50">
          <div className="flex flex-col items-center pt-20 text-white">
            <ul className="flex flex-col items-center gap-6 text-lg">
              <li>
                <a href="#our-story" onClick={() => setIsOpen(false)}>OUR STORY</a>
              </li>
              <li>
                <a href="#menu" onClick={() => setIsOpen(false)}>MENU</a>
              </li>
              <li>
                <a href="#afternoon-tea" onClick={() => setIsOpen(false)}>AFTERNOON TEA</a>
              </li>
              <li>
                <a href="#events" onClick={() => setIsOpen(false)}>EVENTS</a>
              </li>
              <li>
                <a href="#chutnee-family" onClick={() => setIsOpen(false)}>CHUTNEE FAMILY</a>
              </li>
              <li>
                <a href="#contact" onClick={() => setIsOpen(false)}>CONTACT</a>
              </li>
              <li className="bg-white">
                <a href="#reservation" className="text-black p-2" onClick={() => setIsOpen(false)}>
                  RESERVATION
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default MobileNav;
import { InstagramIcon, MapIcon, Phone } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return(
        <footer className="bg-[#009C86] py-4 text-white">
            <div className="container mx-auto text-center">
                <img src={logo} alt="Logo" className="mx-auto my-6 w-30" />
                <ul className='uppercase text-white flex justify-center gap-10 my-6 list-nones'>
                <li>our story</li>
                <li>menu</li>
                <li>afternoon tea</li>
                <li>events</li>
                <li>Chutnée Family</li>
                <li>contact</li>
                </ul>
            <div>
                <p className="uppercase mb-2"><MapIcon size={20} className='inline-block' /> 124 The Broadway, Southall, London, UB1 1QF</p>
                <p><Phone size={20} className='inline-block'/> 02085711688</p>
            </div>
            <div>
                <InstagramIcon size={20} className='inline-block' />
            </div>
            <hr className='my-4'/>
            <p className='uppercase'>Copyright 2024 © All Right Reserved. Developed By Foood.ai</p>
            </div>
        </footer>
    )
}

export default Footer;
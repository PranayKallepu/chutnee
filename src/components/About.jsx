import {Star} from 'lucide-react';
import about1 from '../assets/about-1.png';
import about2 from '../assets/about-2.jpg';
import about3 from '../assets/about-3.jpg';


function About() {
    return (
        <section className='mx-40 h-screen flex flex-col justify-between items-center'>
            <h1 className="uppercase text-center text-5xl text-[#EC1D84] w-3/4">About us love about us</h1>
            <div className="grid grid-cols-3 gap-4 h-5/6 w-250">
                <div className='flex flex-col gap-3'>
                    <div className='p-4 bg-[#EDDCAE] flex flex-col justify-between rounded-md'>
                        <div className='flex gap-3 mb-3'><Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /></div>
                        <p className='text-[#874063]'>
                            NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.
                        </p>
                        <p className='text-[#874063]'>Anu Ajit</p>
                    </div>
                    <div className='rounded-md'>
                        <img src={about1} alt="About us 1" className='w-full h-80' />
                    </div>
                </div>

                <div className='flex flex-col gap-3'> 
                    <div className='rounded-md'>
                        <img src={about2} alt="About us 2" className='w-full h-80' />
                    </div>
                     <div className='p-4 bg-[#EDDCAE] flex flex-col justify-between rounded-md'>
                        <div className='flex gap-3 mb-3'><Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /></div>
                        <p className='text-[#874063]'>
                            NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.
                        </p>
                        <p className='text-[#874063]'>Anu Ajit</p>
                    </div>
                </div>

                <div className='flex flex-col gap-3'>
                    <div className='p-4 bg-[#EDDCAE] flex flex-col justify-between rounded-md'>
                        <div className='flex gap-3 mb-3'><Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /> <Star color='#E9AB51' /></div>
                       <p className='text-[#874063]'>
                            NuR Cafe brings Arabian warmth to Manchester with hearty breakfasts, French-inspired pastries, and halal dishes crafted with care. A luxurious experience awaits, whether for coffee or a full meal.
                        </p>
                        <p className='text-[#874063]'>Anu Ajit</p>
                    </div>
                    <div className='rounded-md'>
                        <img src={about3} alt="About us 3" className='w-full h-80' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;
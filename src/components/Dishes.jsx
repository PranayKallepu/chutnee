import { ChevronsRight } from 'lucide-react';
import dish1 from '../assets/dish-1.jpg';
import dish2 from '../assets/dish-2.jpg';
import dish3 from '../assets/dish-3.jpg';
import dish4 from '../assets/dish-4.jpg';

function Dishes() {
  return (
    <section className="h-screen flex flex-col justify-evenly items-center gap-4">
      <div className="text-center w-3/5">
        <h3 className="text-5xl font-semibold uppercase text-[#EC1D84] ">
          Most Popular Dishes
        </h3>
        <p className='text-[#874063] text-xs'>
          Get a taste of what everyone’s talking about. These are the Chutnée
          favorites our guests keep coming back for:
        </p>
      </div>
      <div className="flex justify-between items-center ml-40 w-full gap-20 h-100 ">
        <div className='flex flex-col items-center'>
            <img src={dish1} className='h-80 w-80' alt="Dish 1" />
            <p className="text-center text-[#874063] mt-2">chicken burger</p>
        </div>
        <div>
            <img src={dish2} className='h-80 w-80' alt="Dish 2" />
            <p className="text-center text-[#874063] mt-2">panni poori</p>
        </div>
        <div>
            <img src={dish3} className='h-80 w-80' alt="Dish 3" />
            <p className="text-center text-[#874063] mt-2">Chocolate Cake</p>
        </div>
        <div>
            <img src={dish4} className='h-80 w-80' alt="Dish 4" />
            <p className="text-center text-[#874063] mt-2">Mango shake</p>
        </div>
      </div>
      <div className='flex justify-center'>
        <button className='bg-[#EC1D84] text-white py-2 px-4'>
          VIEW MENU
          <ChevronsRight className='inline ml-2' />
        </button>
      </div>
    </section>
  );
}
export default Dishes;

import { ChevronLeft, ChevronRight } from "lucide-react";
import breakfast from "../assets/1-burger.png";
import desserts from "../assets/3-deserts.png";
import hotDrinks from "../assets/5-hot-drinks.png";

function BestSeller() {
  return (
    <section className="bg-[#10AC96] h-screen flex flex-col items-center justify-around">
      <h1 className="text-white text-4xl font-bold text-center pt-20">
        Best Sellers
      </h1>
      <div className="grid grid-cols-9 gap-2 text-center items-center justify-center p-4 rounded-full w-full">
        <div className="flex justify-center bg-[#1AC4AC] h-14  w-10 ml-25 items-center text-white">
          <ChevronLeft />
        </div>
        <div className="border-[1px] col-span-2 h-50 flex justify-center items-center border-gray-400">
          <img src={breakfast} width={150} alt="burger" />
        </div>
        <div className="bg-[#00806E] col-span-3 flex items-center justify-center 
            
            [border-radius:60%_40%_30%_70%_/_60%_30%_70%_40%]
            ">
          <img src={hotDrinks} width={250} alt="hot drinks" className="w-44 h-auto" />
        </div>
        <div className="border-[1px] col-span-2 h-50 flex justify-center items-center border-gray-400">
          <img src={desserts} width={150} alt="deserts" />
        </div>
        <div className="flex justify-center bg-[#1AC4AC] h-14 items-center w-10 text-white">
          <ChevronRight />
        </div>
      </div>
      <button className="bg-white p-4 text-[#10AC96] flex">
        VIEW MENU <ChevronRight />
      </button>
    </section>
  );
}
export default BestSeller;

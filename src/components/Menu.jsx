import breakfast from "../assets/1-burger.png";
import streetFood from "../assets/2-street-food.png";
import desserts from "../assets/3-deserts.png";
import tea from "../assets/4-tea.png";
import hotDrinks from "../assets/5-hot-drinks.png";
import coldDrinks from "../assets/6-cold-drinks.png";
function Menu() {
  return (
    <section className="flex flex-col justify-center items-center gap-7 min-h-screen py-12 px-4">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#EC1D84] text-center mb-8">WHAT WE OFFER</h1>
      <div className="flex flex-col gap-8 w-full max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-[#874063]">
          <div className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-full flex justify-center items-center bg-[#FFECB7] transform hover:scale-105 transition-transform">
              <img
                className="w-[150px] h-[150px] md:w-[206px] md:h-[200px] object-contain"
                src={breakfast}
                alt="Breakfast"
              />
            </div>
            <p className="text-center text-lg font-semibold">BREAKFAST</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-full flex justify-center bg-[#FDD4D5] transform hover:scale-105 transition-transform">
              <img
                className="w-[150px] h-[150px] md:w-[206px] md:h-[200px] object-contain"
                src={streetFood}
                alt="Street Food"
              />
            </div>
            <p className="text-center text-lg font-semibold">STREET FOOD</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-full flex justify-center bg-[#FFD9C0] transform hover:scale-105 transition-transform">
              <img
                className="w-[150px] h-[150px] md:w-[206px] md:h-[200px] object-contain"
                src={desserts}
                alt="Desserts"
              />
            </div>
            <p className="text-center text-lg font-semibold">DESSERTS</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-full flex justify-center bg-[#CEE9EA] transform hover:scale-105 transition-transform">
              <img 
                className="w-[150px] h-[150px] md:w-[206px] md:h-[200px] object-contain" 
                src={tea} 
                alt="Tea" 
              />
            </div>
            <p className="text-center text-lg font-semibold">TEA</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="p-5 rounded-full flex justify-center bg-[#FFE9CA] transform hover:scale-105 transition-transform">
              <img
                className="w-[150px] h-[150px] md:w-[180px] md:h-[206px] object-contain"
                src={hotDrinks}
                alt="Hot Drinks"
              />
            </div>
            <p className="text-center text-lg font-semibold">HOT DRINKS</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-full flex justify-center bg-[#FDEAB4] transform hover:scale-105 transition-transform">
              <img
                className="w-[150px] h-[150px] md:w-[206px] md:h-[206px] object-contain"
                src={coldDrinks}
                alt="Cold Drinks"
              />
            </div>
            <p className="text-center text-lg font-semibold">COLD DRINKS</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Menu;

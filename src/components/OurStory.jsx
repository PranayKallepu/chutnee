import vectorImg from "../assets/Vector.png";
import star from "../assets/Vector (1).png"
import { ChevronRight } from "lucide-react";
import MenuImg from "../assets/menu.jpg";
export function OurStory() {
  return (
    <section id="our-story" className="menu-section h-screen flex justify-center items-center ">
      <div className=" flex  items-center gap-6 h-full w-full">
        <div className=""><img className="" src={vectorImg} alt="vector" /></div>
          <div className="w-2xl">
            <h1 className="uppercase text-6xl mb-4 text-[#EC1D84]">
              where tradition meets innovation in every bite.
            </h1>
            <p className="text-sm text-[#874063] mb-4 font-[Work Sans]">
              Founded by a passionate husband-and-wife duo, Chutnée is London’s
              go-to for a bold and refreshing twist on South Asian street food.
              Our dishes are crafted from cherished family recipes using
              hand-picked ingredients, blending authentic flavours with Western
              finesse. From signature chaii to inventive plates paired with our
              vibrant chutneys, every bite is made to surprise and comfort. More
              than a café, our House of Chaii is an experience—where rich teas,
              soulful food, and fusion delights bring the warmth of home to
              every dish
            </p>
            <button className="bg-[#FE1795] text-xs p-4 text-white flex items-center">
              VIEW ABOUT US <ChevronRight size={15} />
            </button>
          </div>
          <div>
            <img className="rounded-bl-[120px] rounded-br-[120px] rounded-tl-[120px] rounded-tr-[120px] w-90" src={MenuImg} alt="menu" />
            <img src={star} alt="star"  className="w-22 relative left-[240px] top-[-70px] z-10" />
          </div>
        </div>
    </section>
  );
}
export default OurStory;

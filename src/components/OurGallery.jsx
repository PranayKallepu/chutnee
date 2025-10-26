import Reel1 from "../assets/reel-1.jpg";
import Reel2 from "../assets/reel-2.png";
import Reel3 from "../assets/reel-3.jpg";
import Reel4 from "../assets/reel-4.jpg";

function OurGallery() {
  return (
    <section className="h-screen flex flex-col gap-10 ml-30 mt-10">
      <h2 className="text-4xl font-bold  text-[#EC1D84]">OUR GALLERY </h2>
      <div className="flex gap-4">
        <img src={Reel1} alt="Reel 1" className="h-100 w-full rounded-2xl" />
        <img src={Reel2} alt="Reel 2" className="h-100 w-full rounded-2xl" />
        <img src={Reel3} alt="Reel 3" className="h-100 w-full rounded-2xl" />
        <img src={Reel4} alt="Reel 4" className="h-100  rounded-2xl" />
      </div>
    </section>
  );
}

export default OurGallery;

import { ChevronRight, Play } from "lucide-react";

function Table() {
  return (
    <section className="h-screen table-container bg-cover bg-center flex items-center justify-around">
      <div className="flex flex-col justify-between w-120">
        <h3 className="uppercase text-white text-5xl">
          Reserve Your Table at Chutnée
        </h3>
        <p className="text-white">
          Whether you're planning a cozy breakfast, a family dinner, or a
          stylish catch-up with friends — we’ve got the perfect seat waiting for
          you.
        </p>
        <div className='flex justify-center'>
        <button className='bg-[#EC1D84] text-white py-2 px-4'>
          BOOK A TABLE
          <ChevronRight className='inline ml-2' />
        </button>
      </div>
      </div>
      <div className="bg-white rounded-full p-6 mr-80"><Play color="#FE1795" /></div>
      <div></div>
    </section>
  );
}
export default Table;

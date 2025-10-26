

function Share() {
  return (
    <section className="min-h-screen bg-[#FFF0F8] flex flex-col justify-evenly px-4 md:px-8 lg:px-30 py-12">
      <h1 className="text-2xl md:text-4xl lg:text-5xl text-[#EC1D84] uppercase font-bold mb-8 lg:mb-0">
        Stay Connected & Share <br className="hidden md:block" /> Your Experience With Us!
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-30 text-white">
        <div className="tik-tok-card flex justify-center items-center">
          <h3 className="text-2xl md:text-3xl font-semibold">TIK TOK</h3>
        </div>
        <div className="ig-card flex justify-center items-center">
          <h3 className="text-2xl md:text-3xl font-semibold">IG</h3>
        </div>
        <div className="snap-card flex justify-center items-center">
          <h3 className="text-2xl md:text-3xl font-semibold">SNAP</h3>
        </div>
      </div>
    </section>
  );
}

export default Share;

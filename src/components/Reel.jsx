import Reel1 from '../assets/reel-1.jpg'
import Reel2 from '../assets/reel-2.png'
import Reel3 from '../assets/reel-3.jpg'
import Reel4 from '../assets/reel-4.jpg'

function Reel() {
    return(
        <section className='h-screen flex flex-col gap-10 justify-center items-center'>
            <div className='flex flex-col text-center'>
                <h2 className='text-4xl font-bold text-center text-[#EC1D84]'>WATCH OUR REELS</h2>
                <p className='text-[#874063] text-sm mt-3'>Get a taste of what everyone’s talking about. These are the Chutnée favorites our guests keep coming back for:</p>
            </div>
            <div className='flex gap-4'>
                <img src={Reel1} alt="Reel 1" className='h-100 w-full rounded-2xl' />
                <img src={Reel2} alt="Reel 2" className='h-100 w-full rounded-2xl' />
                <img src={Reel3} alt="Reel 3" className='h-100 w-full rounded-2xl' />
                <img src={Reel4} alt="Reel 4" className='h-100  rounded-2xl' />
            </div>
        </section>
    )
}

export default Reel
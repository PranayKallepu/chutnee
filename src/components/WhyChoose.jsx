
import chooseImg from '../assets/choose-img.png';
function WhyChoose() {
    return(
        <section className='flex pl-30 pr-30 items-center gap-12 h-screen '>
            <div >
                <img className='rounded-4xl' src={chooseImg} width={400} alt="Why Choose Us" />
            </div>
            <div className='flex flex-col gap-6'>
                <h2 className='uppercase text-4xl text-[#EC1D84]'>Why Choose chutnee</h2>
                <div>
                    <h4 className='text-2xl text-[#874063]'>Fresh Flavours. Authentic Vibes.</h4>
                    <p className='text-[#874063]'>Discover bold, South Asian-inspired cuisine in the heart of Southall. From indulgent halal breakfasts to refined fusion plates, Chutnée blends tradition with modern flair — all served in a vibrant, welcoming space.</p>
                </div>
                <div className='flex justify-between gap-4'>
                    <div className='w-30'><h1 className='text-5xl text-[#10AC96]'>100%</h1>
                    <p className='text-[#874063]'>Locally Sourced Ingredients</p></div>
                    <div className='max-w-50'><h1 className='text-5xl text-[#10AC96]'>98%</h1>
                    <p className='text-[#874063]'>Friendly, Attentive Service</p></div>
                    <div className='max-w-50'><h1 className='text-5xl text-[#10AC96]'>99%</h1>
                    <p className='text-[#874063]'>Perfect for Social Gatherings</p></div>
                </div>
            </div>
        </section>
    )
}
export default WhyChoose;
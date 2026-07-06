import heroImg from "../assets/hero.jpeg";
import frameImg from "../assets/frame.png";

export default function Hero() {
    return (
        <header className="relative min-h-[90vh] w-full flex flex-col md:flex-row items-center justify-center px-margin-mobile md:px-margin-desktop py-stack-xl gap-12 lg:gap-24 z-10 max-w-container-max mx-auto">
            <div className="flex-1 text-center md:text-left reveal-left pt-20 md:pt-0">
                <p className="font-label-caps text-label-caps tracking-[0.4em] mb-6 uppercase text-[#a58623] font-bold">Engagement Celebration</p>
                <h1 className="font-script text-7xl md:text-9xl mb-4 text-[#1c2833] leading-tight">Fawzy</h1>
                <h1 className="font-script text-5xl md:text-7xl mb-4 text-[#d4af37] leading-tight">&amp;</h1>
                <h1 className="font-script text-7xl md:text-9xl mb-8 text-[#1c2833] leading-tight">Donia</h1>
                
                <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto md:mx-0 mb-8 opacity-70"></div>
                
                <p className="font-serif-elegant text-2xl md:text-4xl mb-4 text-[#2c3e50]">August 06, 2026</p>
                <p className="font-serif-elegant text-xl md:text-2xl italic text-[#2c3e50]/80">Silvy Hall • Thursday</p>
            </div>
            
            <div className="flex-1 flex justify-center items-center reveal-right mt-10 md:mt-0">
                <div className="relative w-64 md:w-80 lg:w-96 aspect-[3/4] -rotate-3 hover:rotate-1 transition-transform duration-700">
                    {/* The actual photo */}
                    <div className="absolute inset-0 p-[12%]">
                        <img alt="Hero" className="w-full h-full object-cover shadow-2xl brightness-95 sepia-[0.1]" src={heroImg} />
                    </div>
                    {/* The gold frame overlay */}
                    <img alt="Frame" className="absolute inset-0 w-full h-full object-fill pointer-events-none blend-multiply scale-110 drop-shadow-2xl" src={frameImg} />
                </div>
            </div>
        </header>
    );
}

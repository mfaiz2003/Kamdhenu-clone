import Image from 'next/image';
import Banner from "./assets/banner.png";
import Icon from "./assets/arrow-icon.png";

export default function Homepage(){
    return(
        <>

        {/* Banner Section */}

       <section className=' w-full lg:h-screen h-[60vh] overflow-hidden relative z-10'>
        <div>
            <Image src ={Banner} alt="Banner" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div>
        <div className='absolute z-20 top-[30%] md:top-[40%] left-[2%] md:left-[7%]'>
            <h5 className='text-red-600 text-2xl sm:text-3xl md:text-3xl font-bold'>Transform Your Vision into Reality</h5>
            <h1 className='text-white text-5xl sm:text-6xl md:text-7xl font-bold '>Your Dreams'<br />Trusted Companion​</h1>
        </div>

        <div>
            <button className='absolute flex gap-1 text-white top-[65%] md:top-[480px] pl-3 sm:pl-12 md:pl-28 text-lg md:text-xl hover:scale-105 transition-transform duration-300'>
                <p className='bg-red-600 p-2 rounded-3xl'>Know</p>
                <span className='mt-2 mb-2'>More</span>
                <Image src={Icon}  alt='Icon' className='h-[15px] w-[30px] mt-4 mb-4 invert ml-2' />
            </button>
        </div>
        </div>
        </section>

       {/* Main section */}
       
        <div className='relative z-20 bg-white md:rounded-t-[70px] rounded-t-[50px] md:-mt-20 -mt-24'> 
           <div className='pl-5 pr-5 md:pl-40 md:pr-40'>

            <section className='md:pt-20 pt-15'> 
            <div className='flex justify-between md:gap-10 flex-col md:flex-row'> 
                <div className='w-full h-44'>
                    <h5 className='text-xl font-bold text-red-600'>About</h5>
                    <h1 className='md:text-5xl text-3xl font-bold mt-4'>A Legacy of< br/>Excellence</h1> 
                </div> 
                
                <div className='w-full h-44'>
                    <div className='text-lg md:mt-10'>
                        <p>Kamdhenu Steel has been the gold standard in Branding and Marketing<br />
                        Innovation for over two decades. Our superior, time-tested products<br />
                        empower visionary builders and architects to shape skylines<br /> And dreams nationwide.</p> 
                    </div>
                    <div>
                        <button className='absolute flex gap-1 mt-10 text-lg md:text-xl hover:scale-105 transition-transform duration-300'>
                            <p className='bg-red-600 p-2 rounded-3xl text-white'>Know</p>
                            <span className='mt-2 mb-2 text-red-600'>More</span>
                            <Image src={Icon}  alt='Icon' className='h-[15px] w-[30px] mt-4 mb-4 invert ml-2'
                            style={{ filter: "invert(19%) sepia(100%) saturate(7485%) hue-rotate(2deg) brightness(102%) contrast(107%)" }} 
                            />
                        </button>
                    </div>
                </div>    
            </div>
            </section> 

           </div>
        </div>
     </>
    );
}
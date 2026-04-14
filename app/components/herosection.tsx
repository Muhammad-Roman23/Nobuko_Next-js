export const Herosection = () => {
    return (
        <>
         {/* Hero Section */}
      <div className="relative h-screen bg-black overflow-hidden">
        {/* Background Image + Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583121274602-3e2820c69888')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
        </div>

        {/* Large Red Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 mt-12 -translate-y-1/2 w-[420px] h-[420px] border-[60px] border-red-600 rounded-full opacity-80 pointer-events-none"></div>

        {/* Big Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10">
          <div className="text-[150px] md:text-[170px] font-black tracking-[-10px] mt-20 leading-none text-white/90">
            NJ
          </div>
        </div>

        {/* Car Image */}
        {/* <div className="absolute bottom-0 left-1/2 bg-red -translate-x-1/2 z-20 max-w-5xl w-full">
          <Image
            src="https://images.unsplash.com/photo-1609521263047-f8f205293f24" 
            alt="Red Vintage Car"
            width={1400}
            height={600}
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div> */}

     

  
      </div>
        </>
    )
}
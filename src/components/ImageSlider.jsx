import React ,{useState} from 'react'
const images = [
"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
"https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
"https://images.unsplash.com/photo-1519046904884-53103b34b206",
];

const ImageSlider=()=>{
    const[current,setCurrent]=useState(0);
    const prevSlide=()=>{
      setCurrent((prev)=>prev===0?images.length-1:prev-1)
    }
    const nextSlide=()=>{
        setCurrent((prev)=>prev===images.length-1?0:prev+1)
    }

    return(
       <div className='relative w-full max-w-[1400px] md:mt-4 mx-auto overflow-hidden md:rounded-2xl'>
       
        <img src={images[current]} alt="slider"
        className='w-full h-[300px] md:h-[500px] object-cover object-center transition-all duration-700'
        />

        <button 
        onClick={nextSlide}
        className='absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full'>
              ❮
        </button>
        <button 
        onClick={prevSlide}
        className='absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white px-3 py-2 rounded-full'>
                 ❯
        </button>
       </div>
    )
}

export default ImageSlider
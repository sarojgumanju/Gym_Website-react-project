import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import { servicePlans } from "../../constants/servicePlans" 
import { GrLinkPrevious } from "react-icons/gr";
import { GrLinkNext } from "react-icons/gr";


const NextArrow = ({onClick})=>{
  return(
    <div onClick={onClick} className="top-1/2  absolute right-2 w-12 h-12
    bg-black dark:bg-orange-400 text-white rounded-full flex items-center 
    justify-center cursor-pointer shadow-lg z-20">
      <GrLinkNext />
    </div>
  );
}

const PrevArrow = ({onClick})=>{
  return(
    <div onClick={onClick} className="top-1/2  absolute left-2 w-12 h-12
    bg-black dark:bg-orange-400 text-white rounded-full flex items-center 
    justify-center cursor-pointer shadow-lg z-20">
      <GrLinkPrevious />
    </div>
  )
}

const Service = () => {
    const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    nextArrow : <NextArrow  />,
    prevArrow : <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      }
    ]
  };
  return (
    <>
      <span id="service"></span>
      <div className="py-10 bg-slate-50 dark:bg-black/30 dark:text-white">
        <div className="container">
            <div className="pb-5 sm:pb-10">
                <h1 className="text-3xl font-bold text-center sm:text-5xl">
                    <span className="text-primary dark:text-secondary">Choose  Up</span>
                </h1>
            </div>

            <Slider {...settings}>
                {servicePlans.map((service, index) =>(
                    <div key={index} className="px-4 h-98 overflow-hidden">
                        <div  className="bg-secondary/50 dark:bg-primary/40 text-center dark:text-black space-y-3 sm:space-y-6 sm:py-16 py-8 hover:bg-primary/50  dark:hover:bg-secondary/50  duration-500 rounded-md dark:border-2 h-full w-full">
                        <h1 className="font-bold text-lg mb-6 sm:text-4xl capitalize">{service.title}</h1>
                        <ul>
                            {service.features.map((name, index)=>(
                                <li key={index}>{name}</li>
                            ))}
                        </ul>

                        <div className="mt-10 text-3xl font-bold text-white">
                            ${service.price}
                        </div>
                        <p className="">Duration: {service.duration} day</p>
                    </div>
                    </div>
                
                ))}

            </Slider>

        </div>
      </div>
    </>
  )
}

export default Service

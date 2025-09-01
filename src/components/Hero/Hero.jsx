import { HeroImg } from "../../images";

const Hero = () => {
  return (
    <div className="relative">
      <img
        src={HeroImg}
        alt="HeroImg"
        className="absolute h-full w-full object-cover"
      />
      <div className="relative bg-white/40 dark:bg-black/40">
        <div className="container min-h-[620px] flex items-center justify-center">
          <div className="w-full md:w-[500px] mx-auto text-center">
            <p className=" text-primary font-bold text-2xl capitalize dark:text-white">
              Start Your Fitness
            </p>
            <h1 className="text-5xl dark:text-white md:text-7xl font-bold capitalize">
              Your fitness journey Begins.
            </h1>
            <p className="dark:text-white text-primary text-3xl font-bold">
              The body achieves that the mind believes.
            </p>
            <button className="primary-btn mt-5 dark:text-white">Get Started</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

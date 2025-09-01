import React from "react";
import { Pushup } from "../../images";

const About = () => {
  return (
    <div>
      <span id="about"></span>
      <div className="py-14 bg-slate-50 dark:bg-black/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="">
              <img src={Pushup} alt="Pushup" className="h-[500px]" />
            </div>
            <div className="space-y-3 md-space-y-6">
              <div className="flex gap-4 items-center">
                <h1 className="text-primary/70 text-7xl">01</h1>
                <div className="leading-8">
                  <p className="text-primary capitalize">Global fitness</p>
                  <h1 className="text-2xl md:text-4xl font-bold">About us</h1>
                </div>
              </div>
              <p>
                At our gym, we're more than just a fitness center — we're a
                movement. Founded with a vision to create a space where people
                of all backgrounds, goals, and fitness levels feel empowered,
                supported, and inspired, we’ve built a gym that’s as much about
                mental strength as it is physical. Whether you're here to build
                muscle, lose weight, improve endurance, or just feel better in
                your body, our state-of-the-art equipment, experienced trainers,
                and inclusive atmosphere are here to help you every step of the
                way. We believe fitness is a lifelong journey —
                and you don’t have to walk it alone. Join us and become part of
                a community that lifts each other up — literally and
                figuratively. Let’s get stronger, together.
              </p>
              <button className="button-outline hover:bg-primary/30">
                
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

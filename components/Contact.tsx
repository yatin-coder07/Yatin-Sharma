"use client";

import { motion } from "framer-motion";
import LazyAnimation from "./LazyAnimation";
import { config } from "@/lib/config";

export default function Contact() {
  return (
    <section id="contact" className="sec-6 py-24 md:py-40 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="contact-title text-center md:text-left mb-20">
            <LazyAnimation animation="fade-right">
              <span className="font-sans font-bold uppercase tracking-tighter text-[5rem] md:text-[8.75rem] leading-[1em] md:leading-[0.94em] block text-gray-900">
                Have an AI
              </span>
            </LazyAnimation>
            <LazyAnimation animation="fade-left" delay={0.15}>
              <span className="font-script-one text-[6rem] md:text-[9.75rem] leading-[1em] md:leading-[0.94em] text-[#ADADAD] block text-center">
                Product Idea?
              </span>
            </LazyAnimation>
            <LazyAnimation animation="fade-right" delay={0.3}>
              <span className="font-sans font-bold uppercase tracking-tighter text-[5rem] md:text-[8.75rem] leading-[1em] md:leading-[0.94em] block text-right text-gray-900">
                Let's Build It
              </span>
            </LazyAnimation>
          </div>

          <div className="flex justify-center md:justify-start items-center">
            <LazyAnimation animation="zoom-in" delay={0.5}>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=yatins113@gmail.com&su=Portfolio%20Inquiry&body=Hi%20Yatin%2C%0A%0AI%20saw%20your%20portfolio%20and%20wanted%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn desktop relative w-[16.46rem] h-[16.46rem] flex items-center justify-center cursor-pointer group"
              >
                <div className="z-10 flex items-center gap-2 uppercase text-[0.76rem] font-bold text-gray-900 transition-colors duration-500 group-hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" className="w-[0.76rem] h-[0.76rem]" viewBox="0 0 18 18">
                    <path d="M17.719.109a.651.651,0,0,1,.271.643L15.419,16.181a.644.644,0,0,1-.321.452.655.655,0,0,1-.311.08.688.688,0,0,1-.241-.05L9.252,14.5,6.259,17.788A.61.61,0,0,1,5.787,18a.586.586,0,0,1-.231-.041.651.651,0,0,1-.412-.6V12.815L.4,10.876a.636.636,0,0,1-.08-1.145L17.037.088a.625.625,0,0,1,.683.02ZM14.284,15.166,16.5,1.877,2.1,10.184l3.375,1.376,8.668-6.418-4.8,8.006Z" fill="currentColor" />
                  </svg>
                  <span>Email Me</span>
                </div>

                <div className="circles-ct absolute inset-0">
                  <svg className="w-full h-full rotate-[-90deg]">
                    <rect
                      x="2" y="2"
                      width="calc(100% - 4px)"
                      height="calc(100% - 4px)"
                      rx="100%"
                      className="fill-none stroke-[#1D1D1D] stroke-[1.5px] [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] transition-all duration-500 ease-in-out"
                      pathLength="1"
                    />
                  </svg>
                  <div className="fullcircle absolute inset-0 bg-[#1D1D1D] rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 -z-10" />
                </div>
              </a>
            </LazyAnimation>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-gray-100">
          <div className="navi-add-ct flex flex-wrap justify-center gap-8 md:gap-12">
            {[
              { label: 'GitHub', href: config.contact.github },
              { label: 'LinkedIn', href: config.contact.linkedin },
              {
                label: 'Email', href: "https://mail.google.com/mail/?view=cm&fs=1&to=yatins113@gmail.com&su=Portfolio%20Inquiry&body=Hi%20Yatin%2C%0A%0AI%20saw%20your%20portfolio%20and%20wanted%20to%20connect."
              }
            ].map((item, index) => (
              <LazyAnimation
                key={item.label}
                animation="fade-right"
                delay={0.3 + index * 0.1}
                className="flex items-center gap-4"
              >
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="line-link text-[1rem] uppercase tracking-widest font-bold text-[#ADADAD] hover:text-black transition-colors"
                >
                  {item.label}
                </a>
                {index < 2 && <div className="hidden md:block w-[4.72rem] h-[1px] bg-gray-200" />}
              </LazyAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

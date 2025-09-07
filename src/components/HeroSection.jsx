import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import { Link } from "react-router-dom";
import OptionsSelector from "./OptionSelector";
import { useGetLatestProductsQuery } from "../redux/queries/productApi";

export function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const { data: products, isLoading, refetch } = useGetLatestProductsQuery();

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const AnimatedText = ({ text, delay = 0 }) => {
    return (
      <span>
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: delay + index * 0.03,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            style={{ display: char === " " ? "inline" : "inline-block" }}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    );
  };

  return (
    <section
      ref={containerRef}
      className="relative  mt-32 md:mt-0 min-h-screen overflow-hidden text-black ">
      {/* Side by side layout */}
      <div className="flex-col z-50 md:flex-row flex items-center  min-h-screen  justify-between px-6 md:px-12">
        {/* Left Content */}
        <motion.div
          className="flex-1 text-center "
          style={{ y: contentY, opacity: contentOpacity }}>
          <div className="container-custom">
            <Reveal>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight ">
                <AnimatedText text="Elevate your style" delay={0.5} />
                <br />
                <span className="italic font-light">
                  <AnimatedText text="with timeless fashion." delay={1.1} />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <motion.p
                className="text-lg md:text-xl md:mb-8 leading-relaxed text-gray-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}>
                Designed in{" "}
                <img
                  src="https://flagcdn.com/w20/kw.png"
                  alt="Kuwait Flag"
                  className="w-5 h-5 inline-block"
                />{" "}
                — versatile clothes for modern lives.
              </motion.p>
            </Reveal>
            <Link
              to="/all-products"
              className="hidden md:inline-block bg-black px-4 py-3 rounded-full text-white">
              SHOP NOW
            </Link>
          </div>
        </motion.div>

        {/* Right Option Selector */}
        <motion.div className="flex-1 mt-10 md:mt-0">
          <OptionsSelector products={products} />
        </motion.div>
        <Link
          to="/all-products"
          className=" md:hidden my-5 bg-black px-4 py-3 rounded-full text-white">
          SHOP NOW
        </Link>
      </div>
    </section>
  );
}

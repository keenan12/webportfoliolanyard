"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";

const Lanyard = dynamic(() => import("./Lanyard/Lanyard"), { ssr: false });

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-start overflow-hidden pt-28 md:pt-24">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 items-start">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-3">
            <p className="text-sm md:text-base text-white">
              Tersedia untuk proyek freelance
            </p>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-2 tracking-tight">
            <span className="block text-white mb-2">Muhammad</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              {["S", "u", "h", "e", "n", "d", "y", "."].map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.1,
                    ease: "easeOut",
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-6 max-w-lg leading-relaxed">
            Saya membangun pengalaman digital yang aksesibel, pixel-perfect,
            performa tinggi, dan menarik. Ahli dalam React, Next.js, dan
            Interaksi Web 3D.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
            >
              Lihat Karya
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 border border-white/10 rounded-full font-medium hover:bg-white/5 transition-colors"
            >
              Hubungi Saya
            </a>
          </div>
        </motion.div>

        {/* 3D Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-[50vh] lg:h-screen w-full relative"
        >
          <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-primary/20 to-transparent blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-blue-500/10 to-transparent blur-[120px] -z-10" />
    </section>
  );
}

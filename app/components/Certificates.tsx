"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Data Placeholder untuk Sertifikat
// Ganti src dengan path gambar sertifikat Anda nanti
const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Dicoding Indonesia",
    date: "2024",
    image: "/placeholder-cert.jpg", // Ganti dengan gambar asli
  },
  {
    title: "React Developer Expert",
    issuer: "Dicoding Indonesia",
    date: "2023",
    image: "/placeholder-cert.jpg", // Ganti dengan gambar asli
  },
  {
    title: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "2023",
    image: "/placeholder-cert.jpg", // Ganti dengan gambar asli
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 relative bg-black/20">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sertifikat</h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-neon-blue hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] transition-all duration-300"
            >
              {/* Image Placeholder Area */}
              <div className="relative h-48 w-full bg-white/5 overflow-hidden">
                {/* 
                  NOTE: Uncomment Image component below when you have real images.
                  For now, we use a colored placeholder.
                */}
                {/* 
                <Image 
                  src={cert.image} 
                  alt={cert.title} 
                  fill 
                  className="object-cover transition-transform duration-500 group-hover:scale-110" 
                /> 
                */}
                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-xl group-hover:text-white/40 transition-colors">
                  IMAGE HERE
                </div>
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-1">
                  {cert.issuer}
                </p>
                <p className="text-xs text-white/40">
                  {cert.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

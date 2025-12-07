"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-4">
            Tentang Saya
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Halo! Saya seorang pengembang yang bersemangat menciptakan hal-hal yang hidup
                di internet. Ketertarikan saya pada pengembangan web dimulai pada tahun 2020
                ketika saya mencoba mengedit tema Tumblr kustom — ternyata
                mengutak-atik HTML & CSS itu sangat menyenangkan!
              </p>
              <p>
                Maju ke hari ini, saya mendapat kehormatan bekerja di sebuah{" "}
                <span className="text-foreground font-medium">agensi periklanan</span>, sebuah{" "}
                <span className="text-foreground font-medium">start-up</span>, dan sebuah{" "}
                <span className="text-foreground font-medium">perusahaan besar</span>.
              </p>
              <p>
                Fokus utama saya saat ini adalah membangun produk yang inklusif, aksesibel,
                dan pengalaman digital untuk berbagai klien.
              </p>
            </div>

            <div className="relative group">
              <div className="relative z-10 rounded-2xl overflow-hidden aspect-square bg-white/5 border border-white/10 p-2">
                 {/* Placeholder for profile image - using a div for now */}
                 <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/5 rounded-xl flex items-center justify-center text-muted-foreground">
                    Profile Image
                 </div>
              </div>
              <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

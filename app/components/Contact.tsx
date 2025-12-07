"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hubungi Saya
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto mb-12" />

          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Saya sedang mencari peluang baru. Baik Anda memiliki pertanyaan atau
            hanya ingin menyapa, saya akan mencoba yang terbaik untuk membalas Anda!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-medium mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">hello@example.com</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-medium mb-2">Telepon</h3>
              <p className="text-sm text-muted-foreground">+62 812 3456 7890</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-medium mb-2">Lokasi</h3>
              <p className="text-sm text-muted-foreground">Jakarta, Indonesia</p>
            </div>
          </div>

          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
          >
            Kirim Pesan
            <Mail className="ml-2 w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

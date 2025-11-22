"use client";

import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import ExperienceCard from "@/components/experiences/ExperienceCard";
import { experiences } from "@/data/experiences";

export default function Home() {
  const featuredExperience = experiences[0];
  const recentExperiences = experiences.slice(1, 4);

  return (
    <main className="bg-background min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40 z-10" />
        {/* Placeholder for Video Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1531218138678-2f8e643822c8?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center scale-105 animate-slow-zoom" />

        <div className="relative z-20 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="font-serif text-7xl md:text-9xl font-black tracking-tighter mb-4"
          >
            TEXAS<span className="text-accent">.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-sans text-xl md:text-3xl font-light tracking-[0.2em] uppercase"
          >
            Reimagined
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20"
        >
          <div className="w-[1px] h-24 bg-white/50 overflow-hidden">
            <div className="w-full h-full bg-white animate-scroll-down" />
          </div>
        </motion.div>
      </section>

      {/* As Featured In */}
      <div className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {["VOGUE", "Condé Nast", "Travel + Leisure", "The New York Times"].map((brand) => (
            <span key={brand} className="font-serif text-xl md:text-2xl font-bold tracking-widest">
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Experience */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] w-full bg-stone-800 relative z-10"
            >
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505506874110-6a7a69069a08?q=80&w=1887&auto=format&fit=crop')] bg-cover bg-center" />
            </motion.div>
            <div className="absolute -bottom-12 -right-12 w-2/3 h-2/3 border-2 border-accent z-0 hidden md:block" />
          </div>

          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-accent font-bold tracking-widest uppercase text-sm">Featured Journey</span>
              <h2 className="font-serif text-5xl md:text-6xl font-bold text-primary mt-4 mb-6 leading-tight">
                The Lonestar Legacy
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Discover a side of Texas you never knew existed. From the high deserts of Marfa to the lush vineyards of the Hill Country, this curated expedition redefines the American West.
              </p>
              <Button href="/experiences/marfa-lights-mystery">Discover This Journey</Button>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Gallery Preview / Masonry */}
      <Section className="bg-white">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">Curated Collections</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">Select your next adventure from our exclusive portfolio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-8 mt-0 md:mt-12">
            {recentExperiences.slice(0, 1).map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
          <div className="space-y-8">
            {recentExperiences.slice(1, 2).map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
          <div className="space-y-8 mt-0 md:mt-24">
            {recentExperiences.slice(2, 3).map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <Button href="/experiences" variant="outline" className="!text-primary !border-primary hover:!bg-primary hover:!text-white">
            View All Collections
          </Button>
        </div>
      </Section>

      {/* Testimonial */}
      <section className="py-32 bg-accent text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl md:text-5xl font-bold leading-tight mb-12"
          >
            "An absolute masterpiece of travel. They didn't just show me Texas; they made me feel it."
          </motion.blockquote>
          <cite className="not-italic font-sans text-lg font-bold tracking-widest uppercase">
            — Eleanor Sterling, <span className="opacity-75">Editor in Chief</span>
          </cite>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-3xl font-bold mb-6">TEXAS<span className="text-accent">.</span></h3>
            <p className="text-white/60 max-w-md">
              Redefining luxury travel in the Lone Star State. Curated experiences for the modern explorer.
            </p>
          </div>
          <div>
            <h4 className="font-bold tracking-widest uppercase mb-6 text-sm">Explore</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-accent transition-colors">Experiences</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Journal</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold tracking-widest uppercase mb-6 text-sm">Connect</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-accent transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Email Us</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
}

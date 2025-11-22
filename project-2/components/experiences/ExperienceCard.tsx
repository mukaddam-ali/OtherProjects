"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface Experience {
    id: number;
    title: string;
    category: string;
    image: string;
    slug: string;
}

export default function ExperienceCard({ experience }: { experience: Experience }) {
    return (
        <Link href={`/experiences/${experience.slug}`} className="block group">
            <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative overflow-hidden bg-white shadow-sm group-hover:shadow-xl transition-shadow duration-500"
            >
                <div className="relative aspect-[3/4] overflow-hidden">
                    <div className={`absolute inset-0 ${experience.image} bg-cover bg-center transition-transform duration-700 group-hover:scale-110`} />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <span className="bg-white text-primary px-6 py-3 font-serif font-bold tracking-widest uppercase text-sm">
                            Explore
                        </span>
                    </div>
                </div>

                <div className="p-6">
                    <p className="text-xs font-bold text-accent tracking-widest uppercase mb-2">
                        {experience.category}
                    </p>
                    <h3 className="font-serif text-2xl font-bold text-primary group-hover:text-accent transition-colors duration-300">
                        {experience.title}
                    </h3>
                </div>
            </motion.div>
        </Link>
    );
}

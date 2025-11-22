"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import Section from "@/components/ui/Section";
import ExperienceCard from "@/components/experiences/ExperienceCard";
import { experiences } from "@/data/experiences";
import clsx from "clsx";

const categories = ["All", "Culture", "Gastronomy", "Nature", "Architecture", "History"];

export default function Experiences() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredExperiences = activeCategory === "All"
        ? experiences
        : experiences.filter(exp => exp.category === activeCategory);

    return (
        <main className="bg-background min-h-screen pt-32">
            <Navigation />

            <Section>
                <div className="text-center mb-16">
                    <h1 className="font-serif text-6xl md:text-8xl font-black text-primary mb-6">
                        Curated Journeys
                    </h1>
                    <p className="text-text-secondary text-xl max-w-2xl mx-auto">
                        Select your path. Each experience is designed to reveal the hidden soul of Texas.
                    </p>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={clsx(
                                "px-6 py-2 text-sm font-bold tracking-widest uppercase transition-all duration-300 rounded-full border",
                                activeCategory === category
                                    ? "bg-primary text-white border-primary"
                                    : "bg-transparent text-text-secondary border-gray-200 hover:border-primary hover:text-primary"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Masonry Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredExperiences.map((exp) => (
                            <motion.div
                                key={exp.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                            >
                                <ExperienceCard experience={exp} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </Section>
        </main>
    );
}

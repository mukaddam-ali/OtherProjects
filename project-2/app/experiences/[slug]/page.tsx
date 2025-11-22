import { experiences } from "@/data/experiences";
import { notFound } from "next/navigation";
import Navigation from "@/components/Navigation";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export function generateStaticParams() {
    return experiences.map((experience) => ({
        slug: experience.slug,
    }));
}

export default function ExperienceDetail({ params }: { params: { slug: string } }) {
    const experience = experiences.find((e) => e.slug === params.slug);

    if (!experience) {
        notFound();
    }

    return (
        <main className="bg-background min-h-screen">
            <Navigation />

            {/* Hero Image */}
            <div className="relative h-[80vh] w-full overflow-hidden">
                <div className={`absolute inset-0 ${experience.image} bg-cover bg-center bg-fixed`} />
                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-24 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="max-w-7xl mx-auto">
                        <span className="text-accent font-bold tracking-widest uppercase text-sm md:text-base mb-4 block">
                            {experience.category}
                        </span>
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight max-w-4xl">
                            {experience.title}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <Section>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    {/* Main Content */}
                    <div className="lg:col-span-7 space-y-12">
                        <p className="text-2xl md:text-3xl font-serif leading-relaxed text-primary">
                            {experience.description}
                        </p>

                        <div className="prose prose-lg prose-stone max-w-none font-sans text-text-secondary">
                            <p>
                                Immerse yourself in a journey that transcends the ordinary. This curated experience is designed for the discerning traveler who seeks to understand the deeper narrative of the land.
                            </p>
                            <p>
                                From private access to historical sites to intimate culinary gatherings under the stars, every detail has been meticulously planned to ensure a seamless and unforgettable adventure.
                            </p>
                        </div>

                        <blockquote className="border-l-4 border-accent pl-8 py-4 my-12">
                            <p className="font-serif text-3xl md:text-4xl italic text-primary leading-tight">
                                "A revelation of landscape and culture that stays with you long after you return home."
                            </p>
                        </blockquote>

                        {/* Image Grid */}
                        <div className="grid grid-cols-2 gap-4 md:gap-8 my-12">
                            <div className="aspect-[3/4] bg-stone-300 w-full" />
                            <div className="aspect-[3/4] bg-stone-400 w-full mt-12" />
                        </div>
                    </div>

                    {/* Sidebar / Booking */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-32 bg-white p-8 md:p-12 shadow-xl border-t-4 border-accent">
                            <h3 className="font-serif text-3xl font-bold text-primary mb-8">Journey Details</h3>

                            <div className="space-y-8 mb-12">
                                <div className="flex justify-between items-baseline border-b border-gray-100 pb-4">
                                    <span className="font-bold tracking-widest uppercase text-xs text-text-secondary">Duration</span>
                                    <span className="font-serif text-xl font-bold text-primary">{experience.duration}</span>
                                </div>
                                <div className="flex justify-between items-baseline border-b border-gray-100 pb-4">
                                    <span className="font-bold tracking-widest uppercase text-xs text-text-secondary">Price</span>
                                    <span className="font-serif text-xl font-bold text-primary">{experience.price}</span>
                                </div>
                                <div className="flex justify-between items-baseline border-b border-gray-100 pb-4">
                                    <span className="font-bold tracking-widest uppercase text-xs text-text-secondary">Group Size</span>
                                    <span className="font-serif text-xl font-bold text-primary">Max 8 Guests</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Button className="w-full">Request Booking</Button>
                                <p className="text-center text-sm text-text-secondary">
                                    Speak with our concierge: <span className="text-primary font-bold">+1 (555) 000-0000</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>

            {/* CTA Section */}
            <section className="bg-primary text-white py-32 text-center px-6">
                <div className="max-w-4xl mx-auto space-y-8">
                    <h2 className="font-serif text-5xl md:text-7xl font-bold">Ready to Experience Texas?</h2>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">
                        Let us craft your perfect itinerary. Your journey begins with a conversation.
                    </p>
                    <Button variant="outline" className="mt-8">Contact Concierge</Button>
                </div>
            </section>
        </main>
    );
}

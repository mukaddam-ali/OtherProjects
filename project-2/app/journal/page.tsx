import Navigation from "@/components/Navigation";
import Section from "@/components/ui/Section";

export default function Journal() {
    const posts = [
        {
            id: 1,
            title: "The Art of Slow Travel in West Texas",
            category: "Essay",
            image: "bg-stone-400",
        },
        {
            id: 2,
            title: "A Culinary Renaissance in Houston",
            category: "Food & Drink",
            image: "bg-orange-300",
        },
        {
            id: 3,
            title: "Hidden Modernism: Architecture of the 1950s",
            category: "Design",
            image: "bg-blue-300",
        },
    ];

    return (
        <main className="bg-background min-h-screen pt-32">
            <Navigation />

            <Section>
                <div className="text-center mb-24">
                    <h1 className="font-serif text-6xl md:text-8xl font-black text-primary mb-6">
                        The Journal
                    </h1>
                    <p className="text-text-secondary text-xl max-w-2xl mx-auto">
                        Stories, essays, and visual diaries from the road.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
                    {posts.map((post, index) => (
                        <article key={post.id} className={`group cursor-pointer ${index === 0 ? "md:col-span-2 mb-12" : ""}`}>
                            <div className={`w-full overflow-hidden mb-6 ${index === 0 ? "aspect-[21/9]" : "aspect-[4/3]"}`}>
                                <div className={`w-full h-full ${post.image} transition-transform duration-700 group-hover:scale-105`} />
                            </div>
                            <div className="space-y-3">
                                <span className="text-accent font-bold tracking-widest uppercase text-xs">
                                    {post.category}
                                </span>
                                <h2 className={`font-serif font-bold text-primary group-hover:text-accent transition-colors ${index === 0 ? "text-4xl md:text-5xl" : "text-3xl"}`}>
                                    {post.title}
                                </h2>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>
        </main>
    );
}

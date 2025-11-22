export default function About() {
    return (
        <div className="bg-background min-h-screen py-20 md:py-28">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-5xl md:text-6xl font-bold text-primary mb-12 text-center">
                    Our Story
                </h1>

                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-border space-y-8">
                    <div className="w-full h-96 bg-stone-300 rounded-xl mb-8 bg-[url('https://images.unsplash.com/photo-1533658377885-44133a105536?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />

                    <p className="text-xl text-text-primary leading-relaxed">
                        Founded in 1998, Historic Tours of Texas began with a simple mission: to preserve and share the rich heritage of our great state. What started as a single walking tour in San Antonio has grown into a premier tour company offering experiences across the Texas Hill Country, Galveston, and beyond.
                    </p>

                    <p className="text-xl text-text-primary leading-relaxed">
                        We believe that history is best understood when it is experienced. That's why our tours go beyond the textbooks. We take you to the places where history happened, guided by local experts who are passionate about storytelling.
                    </p>

                    <h2 className="text-3xl font-bold text-primary pt-8">Our Commitment to You</h2>
                    <p className="text-xl text-text-primary leading-relaxed">
                        We understand that travel should be comfortable and stress-free. Our vehicles are modern and air-conditioned, our walking paces are leisurely, and we always prioritize accessibility. Whether you're a lifelong Texan or a first-time visitor, we promise a warm welcome and an unforgettable journey.
                    </p>
                </div>
            </div>
        </div>
    );
}

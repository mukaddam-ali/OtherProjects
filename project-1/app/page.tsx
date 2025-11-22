import Link from "next/link";
import { tours } from "@/data/tours";
import TourCard from "@/components/tours/TourCard";
import { StarIcon } from "@heroicons/react/24/solid";

export default function Home() {
  const featuredTours = tours.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white px-6">
        <div className="absolute inset-0 bg-stone-900">
          {/* Placeholder for Hero Image - In production, use next/image */}
          <div className="w-full h-full opacity-60 bg-[url('https://images.unsplash.com/photo-1531218138678-2f8e643822c8?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg">
            Discover the Rich History of Texas
          </h1>
          <p className="text-xl md:text-2xl font-medium max-w-2xl mx-auto drop-shadow-md">
            Guided tours through the legends, landmarks, and landscapes of the Lone Star State.
          </p>
          <Link
            href="/tours"
            className="inline-block bg-secondary text-white text-xl font-bold px-10 py-5 rounded-full shadow-lg hover:bg-amber-700 transition-all transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-300"
          >
            View Our Tours
          </Link>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              A Glimpse of Our Journeys
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Experience the stories that shaped Texas. Here are a few of our most popular adventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/tours"
              className="inline-block border-2 border-primary text-primary text-lg font-bold px-8 py-4 rounded-lg hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              See All Tours
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative h-96 w-full rounded-2xl overflow-hidden shadow-xl">
                <div className="w-full h-full bg-stone-200 bg-[url('https://images.unsplash.com/photo-1516934024742-b461fba47600?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">
                Passionate About Preservation
              </h2>
              <p className="text-xl text-text-primary leading-relaxed">
                For over 20 years, Historic Tours of Texas has been dedicated to sharing the authentic stories of our state. Our expert guides are historians and storytellers who bring the past to life with accuracy and enthusiasm.
              </p>
              <Link
                href="/about"
                className="inline-block bg-primary text-white text-lg font-bold px-8 py-4 rounded-lg hover:bg-blue-900 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-stone-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-16">
            What Our Travelers Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                name: "Martha S.",
                location: "Dallas, TX",
                quote: "The Alamo tour was absolutely fascinating. Our guide was so knowledgeable and kind. Highly recommended!",
              },
              {
                name: "Robert & Linda",
                location: "Houston, TX",
                quote: "We loved the Hill Country trip. The pace was perfect for us, and the scenery was breathtaking.",
              },
              {
                name: "James T.",
                location: "Austin, TX",
                quote: "A wonderful experience from start to finish. Booking was easy, and the tour exceeded my expectations.",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-10 rounded-xl shadow-md border border-border">
                <div className="flex text-secondary mb-6">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-6 w-6" />
                  ))}
                </div>
                <p className="text-xl text-text-primary italic mb-8 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="text-lg font-bold text-primary">{testimonial.name}</p>
                  <p className="text-text-secondary">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

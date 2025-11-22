import { tours } from "@/data/tours";
import TourCard from "@/components/tours/TourCard";

export default function Tours() {
    return (
        <div className="py-20 md:py-28 bg-background min-h-screen">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                        Our Historic Tours of Texas
                    </h1>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                        Choose from our selection of carefully curated experiences. Each tour is designed to provide an immersive look into the history and culture of our great state.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {tours.map((tour) => (
                        <TourCard key={tour.id} tour={tour} />
                    ))}
                </div>
            </div>
        </div>
    );
}

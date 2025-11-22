import { tours } from "@/data/tours";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon, PhoneIcon, CalendarDaysIcon, ClockIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";

export function generateStaticParams() {
    return tours.map((tour) => ({
        slug: tour.slug,
    }));
}

export default function TourDetail({ params }: { params: { slug: string } }) {
    const tour = tours.find((t) => t.slug === params.slug);

    if (!tour) {
        notFound();
    }

    return (
        <div className="bg-background min-h-screen pb-20">
            {/* Hero Image */}
            <div className={`w-full h-[50vh] min-h-[400px] ${tour.image} bg-cover bg-center relative`}>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 bg-gradient-to-t from-black/80 to-transparent">
                    <div className="max-w-6xl mx-auto">
                        <Link
                            href="/tours"
                            className="inline-flex items-center text-white mb-6 hover:text-secondary transition-colors text-lg font-medium"
                        >
                            <ArrowLeftIcon className="h-5 w-5 mr-2" />
                            Back to All Tours
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
                            {tour.title}
                        </h1>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-3xl font-bold text-primary mb-6">Tour Overview</h2>
                            <p className="text-xl text-text-primary leading-relaxed">
                                {tour.description}
                            </p>
                            <p className="text-xl text-text-primary leading-relaxed mt-6">
                                Join us for an unforgettable journey. Our expert guides will take you through the hidden gems and historic landmarks that make this tour a favorite among travelers. We prioritize comfort and accessibility, ensuring a pleasant experience for everyone.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-3xl font-bold text-primary mb-6">What to Expect</h2>
                            <ul className="space-y-4 text-xl text-text-primary">
                                <li className="flex items-start">
                                    <span className="mr-4 text-secondary font-bold">•</span>
                                    Guided visits to key historical sites.
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-4 text-secondary font-bold">•</span>
                                    Comfortable transportation with air conditioning.
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-4 text-secondary font-bold">•</span>
                                    Ample time for photos and exploration.
                                </li>
                                <li className="flex items-start">
                                    <span className="mr-4 text-secondary font-bold">•</span>
                                    Small group sizes for a personalized experience.
                                </li>
                            </ul>
                        </section>
                    </div>

                    {/* Sidebar / CTA */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-border sticky top-32">
                            <h3 className="text-2xl font-bold text-primary mb-8">Tour Details</h3>

                            <div className="space-y-6 mb-10">
                                <div className="flex items-center gap-4">
                                    <ClockIcon className="h-8 w-8 text-secondary" />
                                    <div>
                                        <p className="text-sm text-text-secondary uppercase tracking-wide font-bold">Duration</p>
                                        <p className="text-xl font-semibold text-text-primary">{tour.duration}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <CurrencyDollarIcon className="h-8 w-8 text-secondary" />
                                    <div>
                                        <p className="text-sm text-text-secondary uppercase tracking-wide font-bold">Price</p>
                                        <p className="text-xl font-semibold text-text-primary">{tour.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <CalendarDaysIcon className="h-8 w-8 text-secondary" />
                                    <div>
                                        <p className="text-sm text-text-secondary uppercase tracking-wide font-bold">Availability</p>
                                        <p className="text-xl font-semibold text-text-primary">Daily Departures</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 text-center">
                                <h4 className="text-xl font-bold text-primary mb-4">Ready to Book?</h4>
                                <p className="text-text-secondary mb-6 text-lg">
                                    Give us a call to reserve your spot. We're happy to answer any questions!
                                </p>
                                <a
                                    href="tel:5551234567"
                                    className="flex items-center justify-center w-full bg-secondary text-white text-xl font-bold py-4 rounded-lg hover:bg-amber-700 transition-colors shadow-md active:scale-95 focus:outline-none focus:ring-4 focus:ring-amber-300"
                                >
                                    <PhoneIcon className="h-6 w-6 mr-3" />
                                    (555) 123-4567
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

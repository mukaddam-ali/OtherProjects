"use client";

import Link from "next/link";
import { ClockIcon, CurrencyDollarIcon } from "@heroicons/react/24/outline";

interface Tour {
    id: number;
    title: string;
    description: string;
    duration: string;
    price: string;
    slug: string;
    image: string;
}

export default function TourCard({ tour }: { tour: Tour }) {
    return (
        <div className="group bg-surface rounded-xl overflow-hidden shadow-md border border-border transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className={`h-64 w-full ${tour.image} bg-cover bg-center`} />

            <div className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                    {tour.title}
                </h3>

                <p className="text-lg text-text-secondary mb-6 line-clamp-3">
                    {tour.description}
                </p>

                <div className="flex flex-wrap gap-6 mb-8 text-text-primary font-medium">
                    <div className="flex items-center gap-2">
                        <ClockIcon className="h-6 w-6 text-secondary" />
                        <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CurrencyDollarIcon className="h-6 w-6 text-secondary" />
                        <span>{tour.price}</span>
                    </div>
                </div>

                <Link
                    href={`/tours/${tour.slug}`}
                    className="block w-full text-center bg-secondary text-white font-bold text-lg py-4 rounded-lg transition-transform active:scale-95 hover:bg-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-300"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}

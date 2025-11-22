"use client";

import { PhoneIcon, EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function Contact() {
    return (
        <div className="bg-background min-h-screen py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <h1 className="text-5xl md:text-6xl font-bold text-primary mb-16 text-center">
                    Contact Us
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div className="bg-white p-10 rounded-2xl shadow-lg border border-border">
                            <h2 className="text-3xl font-bold text-primary mb-8">Get in Touch</h2>

                            <div className="space-y-8">
                                <div className="flex items-start gap-6">
                                    <PhoneIcon className="h-10 w-10 text-secondary flex-shrink-0" />
                                    <div>
                                        <p className="text-lg text-text-secondary font-bold uppercase tracking-wide mb-1">Call Us</p>
                                        <a href="tel:5551234567" className="text-3xl font-bold text-primary hover:text-secondary transition-colors">
                                            (555) 123-4567
                                        </a>
                                        <p className="text-text-secondary mt-2 text-lg">Mon-Fri, 9am - 5pm CST</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6">
                                    <EnvelopeIcon className="h-10 w-10 text-secondary flex-shrink-0" />
                                    <div>
                                        <p className="text-lg text-text-secondary font-bold uppercase tracking-wide mb-1">Email Us</p>
                                        <a href="mailto:info@historictoursoftexas.com" className="text-2xl font-bold text-primary hover:text-secondary transition-colors">
                                            info@historictoursoftexas.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6">
                                    <MapPinIcon className="h-10 w-10 text-secondary flex-shrink-0" />
                                    <div>
                                        <p className="text-lg text-text-secondary font-bold uppercase tracking-wide mb-1">Visit Us</p>
                                        <p className="text-2xl text-text-primary">
                                            123 Alamo Plaza<br />
                                            San Antonio, TX 78205
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 rounded-2xl shadow-lg border border-border">
                        <h2 className="text-3xl font-bold text-primary mb-8">Send a Message</h2>
                        <form className="space-y-8">
                            <div>
                                <label htmlFor="name" className="block text-xl font-bold text-text-primary mb-3">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full px-6 py-4 text-lg rounded-lg border-2 border-border focus:border-secondary focus:ring-2 focus:ring-amber-200 outline-none transition-colors"
                                    placeholder="John Smith"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-xl font-bold text-text-primary mb-3">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-6 py-4 text-lg rounded-lg border-2 border-border focus:border-secondary focus:ring-2 focus:ring-amber-200 outline-none transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-xl font-bold text-text-primary mb-3">
                                    How can we help you?
                                </label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    className="w-full px-6 py-4 text-lg rounded-lg border-2 border-border focus:border-secondary focus:ring-2 focus:ring-amber-200 outline-none transition-colors resize-none"
                                    placeholder="I'm interested in booking a tour..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-secondary text-white text-xl font-bold py-5 rounded-lg hover:bg-amber-700 transition-colors shadow-md active:scale-95 focus:outline-none focus:ring-4 focus:ring-amber-300"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

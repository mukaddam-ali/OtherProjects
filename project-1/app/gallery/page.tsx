export default function Gallery() {
    const images = [
        "bg-stone-300", "bg-red-300", "bg-blue-300",
        "bg-green-300", "bg-amber-300", "bg-purple-300"
    ];

    return (
        <div className="bg-background min-h-screen py-20 md:py-28">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                        Tour Gallery
                    </h1>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                        See the sights that await you. From historic missions to scenic landscapes, Texas is full of beauty.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((color, index) => (
                        <div key={index} className={`aspect-square rounded-xl shadow-md ${color} overflow-hidden hover:shadow-xl transition-shadow duration-300`}>
                            {/* Placeholder for actual images */}
                            <div className="w-full h-full flex items-center justify-center text-white/50 text-4xl font-bold">
                                Image {index + 1}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

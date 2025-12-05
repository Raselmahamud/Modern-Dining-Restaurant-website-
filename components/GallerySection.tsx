import React from 'react';
import { Instagram } from 'lucide-react';

const IMAGES = [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551632436-cbf8dd354ca1?q=80&w=2069&auto=format&fit=crop"
];

const GallerySection: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Atmosphere</h2>
                    <h3 className="mt-2 text-4xl leading-8 font-serif font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Our Gallery
                    </h3>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Take a look inside Swaad. A blend of modern elegance and traditional warmth.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {IMAGES.map((src, index) => (
                        <div 
                            key={index} 
                            className={`relative group overflow-hidden rounded-2xl cursor-pointer ${
                                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                            }`}
                        >
                            <img 
                                src={src} 
                                alt={`Gallery ${index + 1}`} 
                                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                                    index === 0 ? 'h-[400px] md:h-[600px]' : 'h-[200px] md:h-[292px]'
                                }`}
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full text-white">
                                    <Instagram size={24} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-12 text-center">
                     <button className="px-8 py-3 border-2 border-gray-900 text-gray-900 font-bold rounded-full hover:bg-gray-900 hover:text-white transition-all">
                        View All Photos
                     </button>
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
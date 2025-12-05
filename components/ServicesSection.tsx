import React from 'react';
import { Truck, Wifi, Music, Coffee } from 'lucide-react';

const ServicesSection: React.FC = () => {
    const services = [
        {
            icon: <Truck size={32} />,
            title: "Online Ordering",
            desc: "Order your favorites from the comfort of your home with live tracking."
        },
        {
            icon: <Coffee size={32} />,
            title: "Catering",
            desc: "Make your special events memorable with our bespoke catering services."
        },
        {
            icon: <Wifi size={32} />,
            title: "Free Wi-Fi",
            desc: "Stay connected while you enjoy our delicious meals."
        },
        {
            icon: <Music size={32} />,
            title: "Live Music",
            desc: "Enjoy soulful live music performances every weekend evening."
        }
    ];

    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="text-center mb-16">
                    <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Experience</h2>
                    <p className="mt-2 text-4xl leading-8 font-serif font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Our Services
                    </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, idx) => (
                        <div key={idx} className="p-6 bg-gray-50 rounded-2xl text-center hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-100">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-primary mb-6">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                            <p className="text-gray-500">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;

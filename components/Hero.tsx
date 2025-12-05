import React from 'react';
import { ArrowRight, ChefHat, Clock, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
          alt="Restaurant Ambience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[calc(100vh-5rem)] flex flex-col justify-center">
        <div className="max-w-2xl text-white space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
            Authentic Flavors, <br />
            <span className="text-primary">Unforgettable</span> Memories.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 font-light">
            Experience the finest Indian cuisine in a modern, elegant setting.
            From street food classics to royal curries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-primary hover:bg-amber-700 transition-all duration-300 shadow-lg hover:shadow-amber-600/50"
            >
              Order Online
              <ArrowRight className="ml-2 -mr-1" size={20} />
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-lg font-medium rounded-full text-white hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
      
      {/* Features strip */}
      <div className="relative z-20 bg-white shadow-xl -mt-20 mx-4 md:mx-auto max-w-6xl rounded-xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-full text-primary">
                <ChefHat size={32} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">Master Chefs</h3>
                <p className="text-gray-600 mt-1">Culinary experts with decades of experience in authentic cuisine.</p>
            </div>
         </div>
         <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-full text-primary">
                <Utensils size={32} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">Fresh Ingredients</h3>
                <p className="text-gray-600 mt-1">Farm-fresh produce and premium spices sourced globally.</p>
            </div>
         </div>
         <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-100 rounded-full text-primary">
                <Clock size={32} />
            </div>
            <div>
                <h3 className="text-xl font-bold text-gray-800">Fast Delivery</h3>
                <p className="text-gray-600 mt-1">Hot and fresh food delivered to your doorstep in under 45 mins.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Hero;

import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1669485442825-d9dee01c912a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwZXZlbnQlMjBhdWRpZW5jZXxlbnwxfHx8fDE3NTgxOTI4Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Concert audience"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#26a69a]/80 to-transparent"></div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Book Your Tickets Easily!
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Quick & Secure Booking for Your Next Event
          </p>
          <button
            onClick={onGetStarted}
            className="bg-[#6dc3bc] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#5ab3ab] transition-colors"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
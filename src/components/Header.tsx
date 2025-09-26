import { Button } from "./ui/button";

interface HeaderProps {
  onBookNowClick: () => void;
}

export function Header({ onBookNowClick }: HeaderProps) {
  return (
    <header className="bg-[#26a69a] shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white">TicketPro</h1>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-white hover:text-gray-200 transition-colors">
              Home
            </a>
            <a href="#" className="text-white hover:text-gray-200 transition-colors">
              Events
            </a>
            <a href="#" className="text-white hover:text-gray-200 transition-colors">
              About Us
            </a>
            <a href="#" className="text-white hover:text-gray-200 transition-colors">
              Contact
            </a>
          </nav>
          
          {/* Book Now Button */}
          <Button
            onClick={onBookNowClick}
            className="bg-[#6dc3bc] hover:bg-[#5ab3ab] text-white px-6 py-2 rounded-lg transition-colors"
          >
            Book Now
          </Button>
        </div>
      </div>
    </header>
  );
}
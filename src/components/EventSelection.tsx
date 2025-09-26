import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  image: string;
  category: string;
}

interface EventSelectionProps {
  onEventSelect: (event: Event) => void;
}

export function EventSelection({ onEventSelect }: EventSelectionProps) {
  const events: Event[] = [
    {
      id: '1',
      title: 'Summer Music Festival',
      date: '2025-07-15',
      location: 'Central Park, NYC',
      price: 89,
      image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MXx8fHwxNzU4MTIzMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Music'
    },
    {
      id: '2',
      title: 'Broadway Musical Night',
      date: '2025-08-22',
      location: 'Broadway Theater, NYC',
      price: 125,
      image: 'https://images.unsplash.com/photo-1539964604210-db87088e0c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVhdGVyJTIwc3RhZ2UlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTgwODY1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Theater'
    },
    {
      id: '3',
      title: 'Champions League Final',
      date: '2025-09-10',
      location: 'MetLife Stadium, NJ',
      price: 199,
      image: 'https://images.unsplash.com/photo-1686947079063-f1e7a7dfc6a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzdGFkaXVtJTIwZXZlbnR8ZW58MXx8fHwxNzU4MTA4MDk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'Sports'
    }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-[#1d4b87] mb-8 text-center">
        Select Your Event
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <ImageWithFallback
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-[#1d4b87] text-white px-2 py-1 rounded text-sm">
                  {event.category}
                </span>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-xl">{event.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-2">{new Date(event.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</p>
              <p className="text-gray-600 mb-4">{event.location}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#1d4b87]">
                  ${event.price}
                </span>
                <Button
                  onClick={() => onEventSelect(event)}
                  className="bg-[#1d4b87] hover:bg-[#153d6f] text-white"
                >
                  Select Event
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
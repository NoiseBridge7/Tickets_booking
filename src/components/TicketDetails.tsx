import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar, MapPin, Users } from "lucide-react";

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  image: string;
  category: string;
}

interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface TicketDetailsProps {
  event: Event;
  onContinue: (details: {
    ticketType: TicketType;
    quantity: number;
    selectedDate: string;
  }) => void;
  onBack: () => void;
}

export function TicketDetails({ event, onContinue, onBack }: TicketDetailsProps) {
  const [selectedTicketType, setSelectedTicketType] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('1');
  const [selectedDate, setSelectedDate] = useState<string>('');

  const ticketTypes: TicketType[] = [
    {
      id: 'general',
      name: 'General Admission',
      price: event.price,
      description: 'Standard entry to the event'
    },
    {
      id: 'vip',
      name: 'VIP Experience',
      price: event.price * 1.8,
      description: 'Premium seating with exclusive perks'
    },
    {
      id: 'premium',
      name: 'Premium Package',
      price: event.price * 2.5,
      description: 'Best seats in the house with meet & greet'
    }
  ];

  // Generate available dates (next 7 days from event date)
  const generateAvailableDates = () => {
    const eventDate = new Date(event.date);
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(eventDate);
      date.setDate(eventDate.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const availableDates = generateAvailableDates();

  const handleContinue = () => {
    const ticketType = ticketTypes.find(t => t.id === selectedTicketType);
    if (ticketType && quantity && selectedDate) {
      onContinue({
        ticketType,
        quantity: parseInt(quantity),
        selectedDate
      });
    }
  };

  const isFormValid = selectedTicketType && quantity && selectedDate;

  return (
    <div>
      <h2 className="text-3xl font-bold text-[#1d4b87] mb-8 text-center">
        Choose Your Tickets
      </h2>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Event Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#1d4b87]" />
              Event Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">{event.title}</h3>
              <p className="text-gray-600">{event.category}</p>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar className="w-4 h-4" />
              <span>{new Date(event.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}</span>
            </div>
          </CardContent>
        </Card>

        {/* Ticket Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Ticket Type</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="text-base font-semibold mb-4 block">Ticket Type</Label>
              <RadioGroup value={selectedTicketType} onValueChange={setSelectedTicketType}>
                {ticketTypes.map((ticket) => (
                  <div key={ticket.id} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value={ticket.id} id={ticket.id} />
                    <div className="flex-1">
                      <Label htmlFor={ticket.id} className="cursor-pointer">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-semibold">{ticket.name}</p>
                            <p className="text-sm text-gray-600">{ticket.description}</p>
                          </div>
                          <span className="font-bold text-[#1d4b87]">
                            ${ticket.price}
                          </span>
                        </div>
                      </Label>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="quantity" className="text-base font-semibold mb-2 block">
                Number of Tickets
              </Label>
              <Select value={quantity} onValueChange={setQuantity}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select quantity" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'Ticket' : 'Tickets'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="date" className="text-base font-semibold mb-2 block">
                Select Date
              </Label>
              <Select value={selectedDate} onValueChange={setSelectedDate}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose event date" />
                </SelectTrigger>
                <SelectContent>
                  {availableDates.map(date => (
                    <SelectItem key={date} value={date}>
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between mt-8">
        <Button
          onClick={onBack}
          variant="outline"
          className="px-8 py-3"
        >
          Back to Events
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!isFormValid}
          className="bg-[#1d4b87] hover:bg-[#153d6f] text-white px-8 py-3"
        >
          Continue to Review
        </Button>
      </div>
    </div>
  );
}
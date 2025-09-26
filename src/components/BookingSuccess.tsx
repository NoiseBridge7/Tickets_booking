import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { CheckCircle, Download, Mail, Calendar, MapPin } from "lucide-react";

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

interface BookingDetails {
  ticketType: TicketType;
  quantity: number;
  selectedDate: string;
}

interface BookingSuccessProps {
  event: Event;
  bookingDetails: BookingDetails;
  onStartOver: () => void;
}

export function BookingSuccess({ event, bookingDetails, onStartOver }: BookingSuccessProps) {
  const bookingId = `TKT-${Date.now().toString().slice(-8)}`;
  const subtotal = bookingDetails.ticketType.price * bookingDetails.quantity;
  const serviceFee = subtotal * 0.05;
  const total = subtotal + serviceFee;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-[#1d4b87] mb-2">
          Booking Confirmed!
        </h2>
        <p className="text-gray-600">
          Your tickets have been successfully booked. Check your email for confirmation.
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#1d4b87]" />
            Booking Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{event.title}</h3>
                <p className="text-gray-600">{event.category}</p>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{new Date(bookingDetails.selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{event.location}</span>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold">Booking Reference</p>
                <p className="text-lg font-mono text-[#1d4b87]">{bookingId}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-semibold">Ticket Type</p>
                <p className="text-gray-600">{bookingDetails.ticketType.name}</p>
              </div>
              
              <div>
                <p className="font-semibold">Quantity</p>
                <p className="text-gray-600">{bookingDetails.quantity} {bookingDetails.quantity === 1 ? 'ticket' : 'tickets'}</p>
              </div>
              
              <div className="bg-[#1d4b87]/10 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total Paid</span>
                  <span className="text-[#1d4b87]">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <Button variant="outline" className="flex items-center gap-2 p-6">
          <Download className="w-5 h-5" />
          Download Tickets (PDF)
        </Button>
        <Button variant="outline" className="flex items-center gap-2 p-6">
          <Mail className="w-5 h-5" />
          Email Tickets
        </Button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
        <h3 className="font-semibold text-amber-800 mb-2">Important Information</h3>
        <ul className="text-sm text-amber-700 space-y-1">
          <li>• Please arrive at least 30 minutes before the event starts</li>
          <li>• Bring a valid photo ID and your ticket confirmation</li>
          <li>• Check your email for detailed event information and updates</li>
          <li>• Contact support if you need to make changes to your booking</li>
        </ul>
      </div>

      <div className="text-center">
        <Button
          onClick={onStartOver}
          className="bg-[#1d4b87] hover:bg-[#153d6f] text-white px-8 py-3"
        >
          Book Another Event
        </Button>
      </div>
    </div>
  );
}
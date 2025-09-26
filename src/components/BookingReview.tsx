import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { Calendar, MapPin, Ticket, CreditCard } from "lucide-react";
import { useState } from "react";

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

interface BookingReviewProps {
  event: Event;
  bookingDetails: BookingDetails;
  onBack: () => void;
  onComplete: () => void;
}

export function BookingReview({ event, bookingDetails, onBack, onComplete }: BookingReviewProps) {
  const [paymentInfo, setPaymentInfo] = useState({
    email: '',
    name: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const subtotal = bookingDetails.ticketType.price * bookingDetails.quantity;
  const serviceFee = subtotal * 0.05; // 5% service fee
  const total = subtotal + serviceFee;

  const isFormValid = paymentInfo.email && paymentInfo.name && paymentInfo.cardNumber && paymentInfo.expiryDate && paymentInfo.cvv;

  const handleInputChange = (field: string, value: string) => {
    setPaymentInfo(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-[#1d4b87] mb-8 text-center">
        Review & Payment
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Booking Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="w-5 h-5 text-[#1d4b87]" />
              Booking Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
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

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span>{bookingDetails.ticketType.name}</span>
                <span>${bookingDetails.ticketType.price}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Quantity: {bookingDetails.quantity}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Service Fee</span>
                <span>${serviceFee.toFixed(2)}</span>
              </div>
              
              <Separator />
              
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-[#1d4b87]">${total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#1d4b87]" />
              Payment Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={paymentInfo.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={paymentInfo.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={paymentInfo.cardNumber}
                onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiryDate">Expiry Date</Label>
                <Input
                  id="expiryDate"
                  placeholder="MM/YY"
                  value={paymentInfo.expiryDate}
                  onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  value={paymentInfo.cvv}
                  onChange={(e) => handleInputChange('cvv', e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                🔒 Your payment information is secure and encrypted. We never store your card details.
              </p>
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
          Back to Tickets
        </Button>
        <Button
          onClick={onComplete}
          disabled={!isFormValid}
          className="bg-[#1d4b87] hover:bg-[#153d6f] text-white px-8 py-3"
        >
          Complete Booking - ${total.toFixed(2)}
        </Button>
      </div>
    </div>
  );
}
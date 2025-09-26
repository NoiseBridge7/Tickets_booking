"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import {
  MapPin,
  Plus,
  Minus,
  RefreshCw,
  CreditCard,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Event {
  id: string;
  title: string;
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

interface TicketQuantity {
  [key: string]: number;
}

interface AttendeeInfo {
  id: string;
  ticketType: string;
  ticketTypeName: string;
  name: string;
}

interface SinglePageBookingProps {
  onBackToHome: () => void;
}

export function SinglePageBooking({
  onBackToHome,
}: SinglePageBookingProps) {
  // Mock event data - in real app this would come from props or API
  const event: Event = {
    id: "1",
    title: "Summer Music Festival",
    location: "Central Park, NYC",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGZlc3RpdmFsJTIwY3Jvd2R8ZW58MXx8fHwxNzU4MTIzMjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Music",
  };

  const ticketTypes: TicketType[] = [
    {
      id: "general",
      name: "General Admission",
      price: event.price,
      description: "Standard entry to the event",
    },
    {
      id: "vip",
      name: "VIP Experience",
      price: Math.round(event.price * 1.8),
      description: "Premium seating with exclusive perks",
    },
    {
      id: "premium",
      name: "Premium Package",
      price: Math.round(event.price * 2.5),
      description: "Best seats in the house with meet & greet",
    },
  ];

  const [ticketQuantities, setTicketQuantities] =
    useState<TicketQuantity>({
      general: 0,
      vip: 0,
      premium: 0,
    });

  const [contactInfo, setContactInfo] = useState({
    email: "",
    name: "",
  });

  const [attendeeNames, setAttendeeNames] = useState<AttendeeInfo[]>([]);

  const incrementQuantity = (ticketId: string) => {
    const currentTotal = getTotalTickets();
    if (currentTotal < 8) {
      setTicketQuantities((prev) => {
        const newQuantities = {
          ...prev,
          [ticketId]: prev[ticketId] + 1,
        };
        updateAttendeeNames(newQuantities);
        return newQuantities;
      });
    }
  };

  const decrementQuantity = (ticketId: string) => {
    if (ticketQuantities[ticketId] > 0) {
      setTicketQuantities((prev) => {
        const newQuantities = {
          ...prev,
          [ticketId]: prev[ticketId] - 1,
        };
        updateAttendeeNames(newQuantities);
        return newQuantities;
      });
    }
  };

  const resetBooking = () => {
    setTicketQuantities({
      general: 0,
      vip: 0,
      premium: 0,
    });
    setContactInfo({
      email: "",
      name: "",
    });
    setAttendeeNames([]);
  };

  const updateAttendeeNames = (quantities: TicketQuantity) => {
    const newAttendees: AttendeeInfo[] = [];
    let attendeeIndex = 0;

    ticketTypes.forEach((ticketType) => {
      const quantity = quantities[ticketType.id];
      for (let i = 0; i < quantity; i++) {
        const existingAttendee = attendeeNames.find(
          (a) => a.ticketType === ticketType.id && a.id === `${ticketType.id}-${i}`
        );
        
        newAttendees.push({
          id: `${ticketType.id}-${i}`,
          ticketType: ticketType.id,
          ticketTypeName: ticketType.name,
          name: existingAttendee?.name || "",
        });
        attendeeIndex++;
      }
    });

    setAttendeeNames(newAttendees);
  };

  const handleAttendeeNameChange = (attendeeId: string, name: string) => {
    setAttendeeNames((prev) =>
      prev.map((attendee) =>
        attendee.id === attendeeId ? { ...attendee, name } : attendee
      )
    );
  };

  const getTotalTickets = () => {
    return Object.values(ticketQuantities).reduce(
      (sum, qty) => sum + qty,
      0,
    );
  };

  const getSubtotal = () => {
    return ticketTypes.reduce((total, ticket) => {
      return total + ticket.price * ticketQuantities[ticket.id];
    }, 0);
  };

  const subtotal = getSubtotal();
  const serviceFee = subtotal * 0.05;
  const total = subtotal + serviceFee;
  const totalTickets = getTotalTickets();

  const handleContactInputChange = (
    field: string,
    value: string,
  ) => {
    setContactInfo((prev) => ({ ...prev, [field]: value }));
  };

  const isContactFormValid =
    contactInfo.email &&
    contactInfo.name;
  const areAttendeeNamesComplete = 
    attendeeNames.length > 0 && 
    attendeeNames.every((attendee) => attendee.name.trim() !== "");
  const hasTicketsSelected = totalTickets > 0;
  const canProceedToPayment = hasTicketsSelected && isContactFormValid && areAttendeeNamesComplete;

  const getSelectedTicketsSummary = () => {
    return ticketTypes
      .filter((ticket) => ticketQuantities[ticket.id] > 0)
      .map((ticket) => ({
        ...ticket,
        quantity: ticketQuantities[ticket.id],
        subtotal: ticket.price * ticketQuantities[ticket.id],
      }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#26a69a] shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">
                Usiru Events
              </h1>
            </div>
            <Button
              onClick={onBackToHome}
              variant="outline"
              className="bg-[#6dc3bc] hover:bg-[#5ab3ab] text-white hover:text-white border-[#6dc3bc] px-6 py-2 rounded-lg transition-colors"
            >
              ← Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Event Information */}
          <div className="space-y-6">
            <Card>
              <div className="relative h-64 rounded-t-lg overflow-hidden">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#26a69a] text-white px-3 py-1 rounded-full text-sm">
                    {event.category}
                  </span>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-[#26a69a]">
                  {event.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-5 h-5" />
                  <span>{event.location}</span>
                </div>
                
                {/* Contact Information */}
                <div className="space-y-4 border-t pt-4">
                  <h4 className="font-semibold text-[#26a69a]">Contact Information</h4>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="email" className="block mb-2">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={contactInfo.email}
                        onChange={(e) =>
                          handleContactInputChange("email", e.target.value)
                        }
                        className="w-full"
                      />
                      <p className="text-xs text-gray-600 mt-1">
                        We&apos;ll send your ticket confirmation to this email
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="name" className="block mb-2">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        value={contactInfo.name}
                        onChange={(e) =>
                          handleContactInputChange("name", e.target.value)
                        }
                        className="w-full"
                      />
                      <p className="text-xs text-gray-600 mt-1">
                        Name for ticket holder verification
                      </p>
                    </div>
                  </div>
                  
                  {contactInfo.email && contactInfo.name && (
                    <div className="bg-[#26a69a]/10 p-3 rounded-lg">
                      <div className="text-[#26a69a] font-semibold text-sm">
                        ✓ Contact information provided
                      </div>
                    </div>
                  )}
                </div>

                {/* Attendee Names Section - appears dynamically when tickets are selected */}
                {hasTicketsSelected && attendeeNames.length > 0 && (
                  <div className="space-y-4 border-t pt-4">
                    <h4 className="font-semibold text-[#26a69a]">
                      Attendee Information
                    </h4>
                    <div className="space-y-3">
                      <p className="text-xs text-gray-600">
                        Please provide the name for each ticket holder. This will be used for ticket verification and QR code generation.
                      </p>
                      {attendeeNames.map((attendee, index) => (
                        <div key={attendee.id} className="space-y-2">
                          <Label className="text-sm text-[#26a69a]">
                            Ticket #{index + 1} - {attendee.ticketTypeName}
                          </Label>
                          <Input
                            placeholder="Enter attendee full name"
                            value={attendee.name}
                            onChange={(e) =>
                              handleAttendeeNameChange(attendee.id, e.target.value)
                            }
                            className="w-full"
                          />
                        </div>
                      ))}
                      
                      {areAttendeeNamesComplete && (
                        <div className="bg-[#26a69a]/10 p-3 rounded-lg">
                          <div className="text-[#26a69a] font-semibold text-sm">
                            ✓ All attendee names provided
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-[#26a69a] flex items-center justify-between">
                  Book Your Tickets
                  <Button
                    onClick={resetBooking}
                    variant="outline"
                    size="sm"
                    className="text-gray-600"
                  >
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Reset
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Ticket Types with Individual Quantity Selectors */}
                <div>
                  <Label className="text-base font-semibold mb-4 block">
                    Select Ticket Types & Quantities
                  </Label>
                  <div className="space-y-4">
                    {ticketTypes.map((ticket) => (
                      <div
                        key={ticket.id}
                        className="border rounded-lg p-4 hover:bg-gray-50"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold">
                              {ticket.name}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {ticket.description}
                            </p>
                            <p className="font-bold text-[#26a69a] mt-1">
                              ${ticket.price}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Button
                              onClick={() =>
                                decrementQuantity(ticket.id)
                              }
                              disabled={
                                ticketQuantities[ticket.id] <= 0
                              }
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 rounded-full border-[#6dc3bc] text-[#6dc3bc] hover:bg-[#6dc3bc] hover:text-white"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <div className="text-center min-w-[60px]">
                              <div className="text-lg font-bold text-[#26a69a]">
                                {ticketQuantities[ticket.id]}
                              </div>
                            </div>
                            <Button
                              onClick={() =>
                                incrementQuantity(ticket.id)
                              }
                              disabled={totalTickets >= 8}
                              variant="outline"
                              size="sm"
                              className="w-8 h-8 rounded-full border-[#6dc3bc] text-[#6dc3bc] hover:bg-[#6dc3bc] hover:text-white"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          {ticketQuantities[ticket.id] > 0 && (
                            <div className="text-right">
                              <div className="text-sm text-gray-600">
                                Subtotal
                              </div>
                              <div className="font-bold text-[#26a69a]">
                                $
                                {(
                                  ticket.price *
                                  ticketQuantities[ticket.id]
                                ).toFixed(2)}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-gray-600">
                    Maximum 8 tickets per order. Total selected:{" "}
                    {totalTickets}
                  </div>
                </div>

                {/* Validation Messages */}
                {!isContactFormValid && hasTicketsSelected && (
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <p className="text-yellow-800 text-sm">
                      Please complete your contact information in the left panel to proceed.
                    </p>
                  </div>
                )}

                {hasTicketsSelected && isContactFormValid && !areAttendeeNamesComplete && (
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <p className="text-yellow-800 text-sm">
                      Please provide attendee names in the left panel to proceed with booking.
                    </p>
                  </div>
                )}

                {hasTicketsSelected && (
                  <>
                    <Separator />

                    {/* Price Breakdown */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">
                        Price Summary
                      </h3>
                      <div className="space-y-2">
                        {getSelectedTicketsSummary().map(
                          (item) => (
                            <div
                              key={item.id}
                              className="flex justify-between"
                            >
                              <span>
                                {item.name} × {item.quantity}
                              </span>
                              <span>
                                ${item.subtotal.toFixed(2)}
                              </span>
                            </div>
                          ),
                        )}
                        <div className="flex justify-between text-gray-600">
                          <span>Service Fee (5%)</span>
                          <span>${serviceFee.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-xl">
                          <span>Total</span>
                          <span className="text-[#26a69a]">
                            ${total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Proceed to Payment Button */}
                    <Button 
                      disabled={!canProceedToPayment}
                      className="w-full bg-[#6dc3bc] hover:bg-[#5ab3ab] text-white py-4 text-lg font-semibold shadow-lg disabled:bg-gray-300 disabled:cursor-not-allowed"
                      onClick={() => {
                        // TODO: Add payment functionality later
                        console.log("Proceed to payment clicked - functionality to be added later");
                      }}
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      {!hasTicketsSelected 
                        ? "Select Tickets First" 
                        : !isContactFormValid 
                          ? "Complete Contact Info"
                          : !areAttendeeNamesComplete
                            ? "Add Attendee Names"
                            : `Proceed to Payment - ${total.toFixed(2)}`
                      }
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-[#26a69a] border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-center space-x-8 text-sm text-white">
            <a href="#" className="hover:text-gray-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gray-200">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gray-200">
              Support
            </a>
          </div>
          <div className="text-center text-sm text-white mt-4">
            © 2025 Usiru Events. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
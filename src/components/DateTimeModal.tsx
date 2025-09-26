import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Calendar, Clock, Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface DateTimeModalProps {
  availableDates: string[];
  availableTimes: string[];
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  children: React.ReactNode;
}

export function DateTimeModal({
  availableDates,
  availableTimes,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  children,
}: DateTimeModalProps) {
  const [tempSelectedDate, setTempSelectedDate] = useState(selectedDate);
  const [tempSelectedTime, setTempSelectedTime] = useState(selectedTime);
  const [isOpen, setIsOpen] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      weekday: date.toLocaleDateString("en-US", { weekday: "long" }),
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "long" }),
      year: date.getFullYear(),
    };
  };

  const handleConfirm = () => {
    onDateChange(tempSelectedDate);
    onTimeChange(tempSelectedTime);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempSelectedDate(selectedDate);
    setTempSelectedTime(selectedTime);
    setIsOpen(false);
  };

  const isSelectionComplete = tempSelectedDate && tempSelectedTime;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl text-[#26a69a] flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Select Date & Time
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Date Selection */}
          <div>
            <h3 className="font-semibold mb-4">Choose Date</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {availableDates.map((date) => {
                const formatted = formatDate(date);
                const isSelected = tempSelectedDate === date;
                
                return (
                  <Card
                    key={date}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      isSelected
                        ? "border-[#26a69a] bg-[#26a69a]/10 shadow-md"
                        : "hover:border-[#6dc3bc]"
                    }`}
                    onClick={() => setTempSelectedDate(date)}
                  >
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-[#26a69a]">
                          {formatted.weekday}
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatted.month} {formatted.day}, {formatted.year}
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="w-5 h-5 text-[#26a69a]" />
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Choose Time
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {availableTimes.map((time) => {
                const isSelected = tempSelectedTime === time;
                
                return (
                  <Button
                    key={time}
                    variant={isSelected ? "default" : "outline"}
                    className={`h-12 ${
                      isSelected
                        ? "bg-[#26a69a] hover:bg-[#26a69a]/90 text-white"
                        : "border-[#6dc3bc] text-[#26a69a] hover:bg-[#6dc3bc]/10"
                    }`}
                    onClick={() => setTempSelectedTime(time)}
                  >
                    {time}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Selection Summary */}
          {isSelectionComplete && (
            <div className="bg-[#26a69a]/10 p-4 rounded-lg">
              <h4 className="font-semibold text-[#26a69a] mb-2">
                Your Selection
              </h4>
              <div className="text-sm">
                <div className="font-medium">
                  {formatDate(tempSelectedDate).weekday},{" "}
                  {formatDate(tempSelectedDate).month}{" "}
                  {formatDate(tempSelectedDate).day},{" "}
                  {formatDate(tempSelectedDate).year}
                </div>
                <div className="text-gray-600">at {tempSelectedTime}</div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={!isSelectionComplete}
              className="flex-1 bg-[#6dc3bc] hover:bg-[#5ab3ab] text-white"
            >
              Confirm Selection
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
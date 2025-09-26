import { Calendar, Clock } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface DateTimeCardsProps {
  availableDates: string[];
  availableTimes: string[];
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export function DateTimeCards({
  availableDates,
  availableTimes,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: DateTimeCardsProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "short" }),
    };
  };

  return (
    <div className="space-y-6">
      {/* Date Selection */}
      <div>
        <h3 className="text-lg font-semibold text-[#26a69a] mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Choose Date
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {availableDates.map((date) => {
            const formatted = formatDate(date);
            const isSelected = selectedDate === date;
            
            return (
              <Card
                key={date}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isSelected
                    ? "border-[#26a69a] bg-[#26a69a]/10 shadow-md"
                    : "hover:border-[#6dc3bc]"
                }`}
                onClick={() => onDateChange(date)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-xs text-gray-600 mb-1">
                    {formatted.weekday}
                  </div>
                  <div className="text-2xl font-bold text-[#26a69a] mb-1">
                    {formatted.day}
                  </div>
                  <div className="text-xs text-gray-600">
                    {formatted.month}
                  </div>
                  {isSelected && (
                    <Badge className="mt-2 bg-[#26a69a] text-white text-xs">
                      Selected
                    </Badge>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Time Selection */}
      <div>
        <h3 className="text-lg font-semibold text-[#26a69a] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Choose Time
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {availableTimes.map((time) => {
            const isSelected = selectedTime === time;
            
            return (
              <Card
                key={time}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  isSelected
                    ? "border-[#26a69a] bg-[#26a69a]/10 shadow-md"
                    : "hover:border-[#6dc3bc]"
                }`}
                onClick={() => onTimeChange(time)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-lg font-semibold text-[#26a69a]">
                    {time}
                  </div>
                  {isSelected && (
                    <Badge className="mt-2 bg-[#26a69a] text-white text-xs">
                      Selected
                    </Badge>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Clock } from "lucide-react";

interface DateTimeCalendarProps {
  availableDates: string[];
  availableTimes: string[];
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export function DateTimeCalendar({
  availableDates,
  availableTimes,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: DateTimeCalendarProps) {
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(
    selectedDate ? new Date(selectedDate) : undefined
  );

  const availableDateObjects = availableDates.map(date => new Date(date));
  
  const isDateAvailable = (date: Date) => {
    return availableDateObjects.some(
      availableDate => availableDate.toDateString() === date.toDateString()
    );
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date && isDateAvailable(date)) {
      setCalendarDate(date);
      onDateChange(date.toISOString().split('T')[0]);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Calendar Date Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#26a69a]">Select Date</CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={calendarDate}
            onSelect={handleDateSelect}
            disabled={(date) => !isDateAvailable(date)}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      {/* Time Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-[#26a69a] flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Select Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedTime} onValueChange={onTimeChange}>
            <div className="grid grid-cols-2 gap-4">
              {availableTimes.map((time) => (
                <div key={time} className="flex items-center space-x-2">
                  <RadioGroupItem value={time} id={time} />
                  <Label 
                    htmlFor={time}
                    className="cursor-pointer hover:text-[#26a69a] transition-colors"
                  >
                    {time}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
}
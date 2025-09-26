import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Calendar, Clock } from "lucide-react";

interface DateTimeTabsProps {
  availableDates: string[];
  availableTimes: string[];
  selectedDate: string;
  selectedTime: string;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
}

export function DateTimeTabs({
  availableDates,
  availableTimes,
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
}: DateTimeTabsProps) {
  // Group dates by week for better organization
  const groupDatesByWeek = () => {
    const groups: { [key: string]: string[] } = {};
    
    availableDates.forEach(date => {
      const dateObj = new Date(date);
      const weekStart = new Date(dateObj);
      weekStart.setDate(dateObj.getDate() - dateObj.getDay());
      const weekKey = weekStart.toISOString().split('T')[0];
      
      if (!groups[weekKey]) {
        groups[weekKey] = [];
      }
      groups[weekKey].push(date);
    });
    
    return groups;
  };

  const dateGroups = groupDatesByWeek();
  const groupKeys = Object.keys(dateGroups);

  const formatDateForButton = (dateString: string) => {
    const date = new Date(dateString);
    return {
      full: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[#26a69a] flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Select Date & Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={groupKeys[0]} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            {groupKeys.map((weekKey, index) => (
              <TabsTrigger key={weekKey} value={weekKey}>
                Week {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>

          {groupKeys.map((weekKey) => (
            <TabsContent key={weekKey} value={weekKey} className="space-y-6">
              {/* Dates for this week */}
              <div>
                <h4 className="font-medium mb-3">Choose Date</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {dateGroups[weekKey].map((date) => {
                    const formatted = formatDateForButton(date);
                    const isSelected = selectedDate === date;
                    
                    return (
                      <Button
                        key={date}
                        variant={isSelected ? "default" : "outline"}
                        className={`h-auto py-3 flex flex-col ${
                          isSelected
                            ? "bg-[#26a69a] hover:bg-[#26a69a]/90 text-white"
                            : "border-[#6dc3bc] text-[#26a69a] hover:bg-[#6dc3bc]/10"
                        }`}
                        onClick={() => onDateChange(date)}
                      >
                        <span className="text-xs opacity-70">
                          {formatted.weekday}
                        </span>
                        <span className="font-semibold">
                          {formatted.day}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Choose Time
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {availableTimes.map((time) => {
                    const isSelected = selectedTime === time;
                    
                    return (
                      <Button
                        key={time}
                        variant={isSelected ? "default" : "outline"}
                        className={
                          isSelected
                            ? "bg-[#26a69a] hover:bg-[#26a69a]/90 text-white"
                            : "border-[#6dc3bc] text-[#26a69a] hover:bg-[#6dc3bc]/10"
                        }
                        onClick={() => onTimeChange(time)}
                      >
                        {time}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
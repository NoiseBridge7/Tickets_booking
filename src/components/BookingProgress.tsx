interface BookingProgressProps {
  currentStep: number;
  totalSteps: number;
}

export function BookingProgress({ currentStep, totalSteps }: BookingProgressProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber <= currentStep;
          const isCurrent = stepNumber === currentStep;
          
          return (
            <div key={stepNumber} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  isActive
                    ? 'bg-[#1d4b87] text-white'
                    : 'bg-gray-200 text-gray-600'
                } ${isCurrent ? 'ring-2 ring-[#1d4b87] ring-offset-2' : ''}`}
              >
                {stepNumber}
              </div>
              {stepNumber < totalSteps && (
                <div
                  className={`flex-1 h-0.5 mx-4 ${
                    stepNumber < currentStep ? 'bg-[#1d4b87]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-sm text-gray-600">Event Selection</span>
        <span className="text-sm text-gray-600">Ticket Details</span>
        <span className="text-sm text-gray-600">Review & Pay</span>
      </div>
    </div>
  );
}
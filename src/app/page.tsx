"use client";

import { SinglePageBooking } from "../components/SinglePageBooking";

export default function Page() {
  const handleBackToHome = () => {
    // TODO: Navigate to home page when implemented
    console.log("Back to home clicked - implement navigation later");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SinglePageBooking onBackToHome={handleBackToHome} />
    </div>
  );
}
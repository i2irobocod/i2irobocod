import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/book-demo")({
  component: BookDemoComponent,
});

function BookDemoComponent() {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [confirmed, setConfirmed] = useState(false);

  // Generate 8 upcoming dates
  const upcomingDates = Array.from({ length: 8 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      value: d.toISOString().split("T")[0],
      label: d.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' })
    };
  });

  const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM", "06:30 PM"];

  if (confirmed) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-primary-deep" />
        </div>
        <h1 className="text-4xl font-black text-primary-deep mb-4">Demo Confirmed!</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          We've successfully scheduled your demo class for {new Date(selectedDate).toLocaleDateString()} at {selectedTime}. We'll send you an email with the joining details shortly.
        </p>
        <button
          onClick={() => window.location.href = "/"}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-8 text-sm font-bold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center">
          <button 
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-sm font-bold text-primary-deep hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-black text-primary-deep mb-3">Select Date & Time</h1>
          <p className="text-muted-foreground">Choose a convenient slot for your 45-minute interactive demo session.</p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-soft border border-border">
          {/* Date Selection */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-primary-deep mb-4">1. Select a Date</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {upcomingDates.map((date) => (
                <button
                  key={date.value}
                  onClick={() => setSelectedDate(date.value)}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all ${
                    selectedDate === date.value 
                    ? "bg-primary text-white border-primary shadow-soft" 
                    : "bg-transparent text-primary-deep border-border hover:border-primary/40 hover:bg-primary-soft"
                  }`}
                >
                  {date.label}
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-10">
            <h2 className="text-lg font-bold text-primary-deep mb-4">2. Select a Time</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 px-2 rounded-xl text-sm font-bold border transition-all ${
                    selectedTime === time 
                    ? "bg-primary text-white border-primary shadow-soft" 
                    : "bg-transparent text-primary-deep border-border hover:border-primary/40 hover:bg-primary-soft"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <div className="pt-6 border-t border-border">
            <button
              disabled={!selectedDate || !selectedTime}
              onClick={() => setConfirmed(true)}
              className="w-full inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-accent px-8 text-base font-bold text-primary-deep shadow-yellow transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:shadow-none"
            >
              Confirm demo class
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

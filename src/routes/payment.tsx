import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useState } from "react";

// define search params for the route
export const Route = createFileRoute("/payment")({
  component: PaymentPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      course: (search.course as string) || "Unknown Course",
      plan: (search.plan as string) || "1-on-1 Mentoring",
      type: (search.type as string) || "junior", // 'junior' or 'senior'
      amount: (search.amount as string) || "$0.00",
      eagleViewId: search.eagleViewId as string | undefined
    };
  },
});

function PaymentPage() {
  const { course, plan, type, amount, eagleViewId } = Route.useSearch();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleEnroll = () => {
    setIsProcessing(true);
    // mock processing time
    setTimeout(() => {
      // Add to local storage
      const existing = localStorage.getItem('enrolledCourses');
      const enrolled = existing ? JSON.parse(existing) : [];
      
      let userId: string;
      if (eagleViewId) {
        userId = eagleViewId;
      } else {
        const userStr = localStorage.getItem('currentUser');
        const user = userStr ? JSON.parse(userStr) : { id: 'ST000' };
        userId = user.id;
      }

      // avoid duplicates based on course name and studentId
      if (!enrolled.find((e: any) => e.name === course && e.studentId === userId)) {
        enrolled.push({
          studentId: userId,
          name: course,
          plan: plan,
          type: type, // to know if it's a junior or senior course
          enrolledAt: new Date().toISOString(),
          assignedTeacher: null
        });
        localStorage.setItem('enrolledCourses', JSON.stringify(enrolled));
      }

      setIsSuccess(true);
      
      // go back to the dashboard after success to see the enrolled course
      setTimeout(() => {
        navigate({ to: '/student-dashboard', search: { tab: 'ongoing', eagleViewId: eagleViewId } });
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-primary-soft/40 p-4">
        <div className="flex flex-col items-center rounded-3xl border border-border bg-white p-12 text-center shadow-lift">
          <CheckCircle2 className="mb-4 h-16 w-16 text-green-500" />
          <h2 className="mb-2 text-3xl font-black text-primary-deep">Payment Successful!</h2>
          <p className="text-muted-foreground">You are now enrolled in {course}. Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-soft/40 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => window.history.back()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
          >
            <ArrowLeft className="h-5 w-5" /> Back
          </button>
          <h1 className="text-3xl font-black text-primary-deep">Checkout</h1>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Order Summary */}
          <div className="rounded-3xl border border-border bg-white p-8 shadow-soft">
            <h2 className="mb-6 text-xl font-bold text-primary-deep">Order Summary</h2>
            <div className="mb-6 space-y-4">
              <div className="flex justify-between border-b border-border pb-4">
                <span className="font-medium text-muted-foreground">Course</span>
                <span className="font-bold text-primary-deep">{course}</span>
              </div>
              <div className="flex justify-between border-b border-border pb-4">
                <span className="font-medium text-muted-foreground">Learning Plan</span>
                <span className="font-bold text-primary-deep">{plan}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="font-medium text-muted-foreground">Total (Demo)</span>
                <span className="text-2xl font-black text-primary">{amount}</span>
              </div>
            </div>
          </div>

          {/* Dummy Payment Form */}
          <div className="rounded-3xl border border-border bg-white p-8 shadow-soft">
            <h2 className="mb-6 text-xl font-bold text-primary-deep">Payment Details</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-muted-foreground">Card Number</label>
                <input 
                  type="text" 
                  disabled
                  value="**** **** **** 4242"
                  className="w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-muted-foreground">Expiry</label>
                  <input 
                    type="text" 
                    disabled
                    value="12/26"
                    className="w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-muted-foreground">CVC</label>
                  <input 
                    type="text" 
                    disabled
                    value="***"
                    className="w-full rounded-xl border border-border bg-muted/50 p-3 text-primary-deep opacity-70"
                  />
                </div>
              </div>
            </div>
            
            <button
              onClick={handleEnroll}
              disabled={isProcessing}
              className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-2xl bg-accent font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isProcessing ? "Processing..." : "Complete Enrollment"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

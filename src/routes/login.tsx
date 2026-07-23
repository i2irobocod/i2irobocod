import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({
  component: Login,
});

function PrimaryButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-accent font-bold text-accent-foreground shadow-yellow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 px-6 text-sm ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

const MOCK_STUDENTS = [
  { id: 'ST001', name: 'Student 1', email: 'st1@example.com', age: 10, type: 'junior' },
  { id: 'ST002', name: 'Student 2', email: 'st2@example.com', age: 11, type: 'junior' },
  { id: 'ST003', name: 'Student 3', email: 'st3@example.com', age: 14, type: 'senior' },
  { id: 'ST004', name: 'Student 4', email: 'st4@example.com', age: 15, type: 'senior' },
  { id: 'ST005', name: 'Student 5', email: 'st5@example.com', age: 16, type: 'senior' },
];

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      
      // Successfully logged in
      navigate({ to: '/student-dashboard', search: { tab: 'ongoing', eagleViewId: undefined } });
    } catch (error: any) {
      console.error("Email login failed", error);
      setErrorMsg(error.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/student-dashboard`,
        },
      });
      if (error) throw error;
    } catch (error) {
      console.error("Google login failed", error);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-primary-soft/40 p-4 text-foreground sm:p-8">
      {/* Back button */}
      <div className="absolute left-4 top-4 sm:left-8 sm:top-8">
        <Link
          to="/"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border-2 border-primary/20 bg-white px-4 text-sm font-bold text-primary-deep shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
        >
          <ArrowLeft className="h-5 w-5" /> Back to home
        </Link>
      </div>

      <div className="w-full max-w-md">
        {/* Logo or Brand */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-soft">
              i2i
            </span>
            <span className="text-xl font-black tracking-tight text-primary-deep">
              i2i <span className="text-accent-foreground/70">Online</span>
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-3xl border border-border bg-white p-8 shadow-lift sm:p-10">
          <div className="text-center">
            <h2 className="mt-5 text-3xl font-black text-primary-deep sm:text-4xl">
              Log In
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Enter your details to access your dashboard.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleEmailLogin}>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-primary-deep">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-bold text-primary-deep">
                  Password
                </label>
                <a
                  href="#"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {errorMsg && (
              <div className="text-sm text-red-500 text-center font-medium">
                {errorMsg}
              </div>
            )}

            <PrimaryButton type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"} <ArrowRight className="h-5 w-5" />
            </PrimaryButton>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 font-bold text-muted-foreground">
                  or continue with email
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-border bg-white px-6 text-base font-medium text-primary-deep shadow-sm transition-all hover:-translate-y-0.5 hover:bg-gray-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            <div className="relative py-2 mt-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 font-bold text-muted-foreground">
                  Demo Fallback Login
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Admin", "Writer", "Teacher 1", "Teacher 2", "Student 1", "Student 2", "Student 3", "Student 4"].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    // Ensure mock students exist
                    if (!localStorage.getItem('students')) {
                      localStorage.setItem('students', JSON.stringify(MOCK_STUDENTS));
                    }

                    if (role === 'Admin') {
                      localStorage.setItem('currentUser', JSON.stringify({ role: 'admin' }));
                      navigate({ to: '/admin-dashboard' });
                    } else if (role === 'Writer') {
                      localStorage.setItem('currentUser', JSON.stringify({ role: 'writer' }));
                      navigate({ to: '/writer-dashboard' });
                    } else if (role.startsWith('Teacher')) {
                      localStorage.setItem('currentUser', JSON.stringify({ role: 'teacher', name: role }));
                      navigate({ to: '/teacher-dashboard', search: { eagleViewName: undefined } });
                    } else if (role.startsWith('Student')) {
                      const student = MOCK_STUDENTS.find(s => s.name === role);
                      if (student) {
                         localStorage.setItem('currentUser', JSON.stringify({ role: 'student', id: student.id, name: student.name, type: student.type }));
                         navigate({ to: '/student-dashboard', search: { tab: 'ongoing', eagleViewId: undefined } });
                      }
                    }
                  }}
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-border bg-white px-2 text-xs font-bold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft"
                >
                  {role}
                </button>
              ))}
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a href="#" className="font-bold text-primary hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

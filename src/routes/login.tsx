import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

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

function GhostButton({
  children,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-border bg-white px-6 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-soft ${className}`}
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

          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-primary-deep">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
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
                placeholder="••••••••"
                className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm text-primary-deep transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <PrimaryButton type="submit" className="w-full">
              Sign In <ArrowRight className="h-5 w-5" />
            </PrimaryButton>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 font-bold text-muted-foreground">
                  Demo Login
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Admin", "Teacher 1", "Teacher 2", "Student 1", "Student 2", "Student 3", "Student 4", "Student 5"].map((role) => (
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
                    } else if (role.startsWith('Teacher')) {
                      localStorage.setItem('currentUser', JSON.stringify({ role: 'teacher', name: role }));
                      navigate({ to: '/teacher-dashboard' });
                    } else if (role.startsWith('Student')) {
                      const student = MOCK_STUDENTS.find(s => s.name === role);
                      if (student) {
                        localStorage.setItem('currentUser', JSON.stringify({ role: 'student', id: student.id, name: student.name }));
                        navigate({ to: student.type === 'senior' ? '/senior-courses' : '/junior-courses' });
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

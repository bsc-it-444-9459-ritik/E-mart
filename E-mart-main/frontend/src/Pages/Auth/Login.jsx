import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useLoginHook } from "@/hooks/user.hook";

const trustPoints = [
  "Fast checkout with saved account access",
  "Track orders and manage your profile in one place",
  "Protected sessions with cookie-based authentication",
];

const Login = () => {
  const loginMutation = useLoginHook();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      email: e.target.email.value,
      password: e.target.password.value,
    };
    loginMutation.mutate(formData);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(15,23,42,0.08),_transparent_30%),linear-gradient(135deg,_#f8fafc_0%,_#e2e8f0_45%,_#cbd5e1_100%)]">
      <div className="absolute inset-0">
        <div className="absolute left-[-6rem] top-16 h-48 w-48 rounded-full bg-amber-300/25 blur-3xl" />
        <div className="absolute bottom-10 right-[-4rem] h-56 w-56 rounded-full bg-sky-300/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="hidden rounded-[2rem] border border-slate-200/70 bg-slate-950 p-10 text-white shadow-2xl lg:block">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-300">E-Mart</p>
              <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
            </div>
          </div>

          <p className="max-w-lg text-base leading-7 text-slate-300">
            Sign in to continue shopping, review your cart, and manage purchases without losing momentum.
          </p>

          <div className="mt-10 space-y-4">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 text-emerald-300" />
                <p className="text-sm text-slate-200">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-2 text-sm text-amber-200">
              <Sparkles className="h-4 w-4" />
              Smooth sign-in flow
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Use the same email and password you registered with. Your session is maintained with secure cookies.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <div className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.14)] backdrop-blur xl:p-8">
            <div className="mb-8">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Account Access</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Log in to your account</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                New here?{" "}
                <Link className="font-semibold text-slate-900 underline underline-offset-4" to="/register">
                  Create an account
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-sm font-medium text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <Link className="text-xs font-semibold text-slate-700 underline underline-offset-4" to="/forgot-password">
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
                />
              </div>

              <Button
                type="submit"
                disabled={loginMutation.isPending}
                className="h-12 w-full rounded-2xl bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {loginMutation.isPending ? <Spinner className="size-4" /> : "Log In"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;

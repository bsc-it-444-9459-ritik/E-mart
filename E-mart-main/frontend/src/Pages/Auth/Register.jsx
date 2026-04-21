import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Link } from "react-router-dom";
import { useRegisterHook } from "@/hooks/user.hook";

const Register = () => {
  const registerMutation = useRegisterHook();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };
    registerMutation.mutate(formData);
  };

  return (
    <section className="min-h-screen bg-[linear-gradient(160deg,_#fff7ed_0%,_#ffedd5_28%,_#e0f2fe_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_24px_70px_rgba(148,163,184,0.25)] backdrop-blur lg:p-8">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-orange-500">Create Account</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Join E-Mart and start shopping smarter</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Create your account to unlock smoother checkout, profile management, and purchase visibility.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-slate-700" htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-12 w-full rounded-2xl border border-orange-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-orange-300"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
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
                  className="h-12 w-full rounded-2xl border border-orange-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-orange-300"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <div className="flex items-center justify-between gap-4">
                  <label className="text-sm font-medium text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <span className="text-xs text-slate-500">Use a strong password you can remember</span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  required
                  className="h-12 w-full rounded-2xl border border-orange-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-orange-300"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={registerMutation.isPending}
              className="h-12 w-full rounded-2xl bg-orange-500 text-sm font-semibold text-white hover:bg-orange-400"
            >
              {registerMutation.isPending ? <Spinner className="size-4" /> : "Create Account"}
            </Button>
          </form>

          <p className="mt-5 text-sm text-slate-600">
            Already have an account?{" "}
            <Link className="font-semibold text-slate-900 underline underline-offset-4" to="/login">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;

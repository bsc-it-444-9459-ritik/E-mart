import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useResetPasswordHook } from "@/hooks/user.hook";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

const ResetPassword = () => {
  const { token } = useParams();
  const resetPasswordMutation = useResetPasswordHook();

  const handleSubmit = (e) => {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    resetPasswordMutation.mutate({ token, password });
  };

  return (
    <section className="min-h-screen bg-[linear-gradient(160deg,_#f8fafc_0%,_#e2e8f0_40%,_#ffedd5_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(148,163,184,0.22)] backdrop-blur lg:p-8">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Reset Password</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Create a new password</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Choose a strong new password for your E-Mart account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                New password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter new password"
                autoComplete="new-password"
                required
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="confirmPassword">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Confirm new password"
                autoComplete="new-password"
                required
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-slate-400"
              />
            </div>

            <Button
              type="submit"
              disabled={resetPasswordMutation.isPending}
              className="h-12 w-full rounded-2xl bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {resetPasswordMutation.isPending ? <Spinner className="size-4" /> : "Update Password"}
            </Button>
          </form>

          <p className="mt-5 text-sm text-slate-600">
            <Link className="font-semibold text-slate-900 underline underline-offset-4" to="/login">
              Return to login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;

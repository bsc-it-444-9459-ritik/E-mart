import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { useForgotPasswordHook } from "@/hooks/user.hook";

const ForgotPassword = () => {
  const forgotPasswordMutation = useForgotPasswordHook();
  const resetUrl = forgotPasswordMutation.data?.resetUrl;

  const handleSubmit = (e) => {
    e.preventDefault();
    forgotPasswordMutation.mutate({
      email: e.target.email.value,
    });
  };

  const copyResetLink = async () => {
    if (!resetUrl) return;

    try {
      await navigator.clipboard.writeText(resetUrl);
      toast.success("Reset link copied");
    } catch (error) {
      toast.error("Failed to copy reset link");
    }
  };

  return (
    <section className="min-h-screen bg-[linear-gradient(160deg,_#fffaf0_0%,_#ffedd5_35%,_#f1f5f9_100%)]">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_24px_70px_rgba(148,163,184,0.22)] backdrop-blur lg:p-8">
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-orange-500">Forgot Password</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">Reset your account password</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Enter your email address and we will send you a reset link.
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
                className="h-12 w-full rounded-2xl border border-orange-100 bg-white px-4 text-sm text-slate-900 outline-none transition focus:border-orange-300"
              />
            </div>

            <Button
              type="submit"
              disabled={forgotPasswordMutation.isPending}
              className="h-12 w-full rounded-2xl bg-orange-500 text-sm font-semibold text-white hover:bg-orange-400"
            >
              {forgotPasswordMutation.isPending ? <Spinner className="size-4" /> : "Send Reset Link"}
            </Button>
          </form>

          {resetUrl && (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-emerald-900">Development reset link</p>
                <button
                  type="button"
                  onClick={copyResetLink}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
              <p className="mt-2 text-sm leading-6 text-emerald-800">
                Email is not configured, so you can continue using this link:
              </p>
              <a
                href={resetUrl}
                className="mt-3 block break-all text-sm font-medium text-emerald-900 underline underline-offset-4"
              >
                {resetUrl}
              </a>
            </div>
          )}

          <p className="mt-5 text-sm text-slate-600">
            Remember your password?{" "}
            <Link className="font-semibold text-slate-900 underline underline-offset-4" to="/login">
              Back to login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;

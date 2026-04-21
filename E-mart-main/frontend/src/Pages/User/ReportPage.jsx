import Footer from "@/components/Footer";
import { useGetSiteContentHook, useSubmitReportHook } from "@/hooks/site.hook";
import { usePageMotion } from "@/hooks/usePageMotion";
import { useUserStore } from "@/store/userStore";
import { AlertTriangle, CircleCheckBig, LoaderCircle, ShieldAlert } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const inputClassName =
  "w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none";

const defaultCategories = [
  "Order issue",
  "Payment issue",
  "Product quality",
  "Delivery delay",
  "Account support",
  "Technical bug",
];

const defaultPriorities = ["low", "medium", "high", "urgent"];

const ReportPage = () => {
  const user = useUserStore((state) => state.user);
  const { data, isLoading } = useGetSiteContentHook();
  const { mutate, isPending } = useSubmitReportHook();
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issueType: "Order issue",
    priority: "medium",
    orderId: "",
    description: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: user?.name || "",
      email: user?.email || "",
    }));
  }, [user]);

  usePageMotion(pageRef, [data?.report?.totalReports]);

  const reportData = data?.report;
  const summaryCards = [
    {
      label: "Open reports",
      value: reportData?.reportSummary?.open || 0,
      icon: ShieldAlert,
      tone: "bg-rose-50 text-rose-700",
    },
    {
      label: "In review",
      value: reportData?.reportSummary?.["in-review"] || 0,
      icon: LoaderCircle,
      tone: "bg-amber-50 text-amber-700",
    },
    {
      label: "Resolved",
      value: reportData?.reportSummary?.resolved || 0,
      icon: CircleCheckBig,
      tone: "bg-emerald-50 text-emerald-700",
    },
  ];

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    mutate(formData, {
      onSuccess: () => {
        setFormData((prev) => ({
          ...prev,
          orderId: "",
          description: "",
        }));
      },
    });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-stone-950 text-white" data-scroll-section>
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.22),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.16),_transparent_24%),linear-gradient(180deg,#0c0a09_0%,#171717_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8" data-reveal="hero">
          <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-sm font-semibold text-amber-200">
            Dynamic Report Center
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            Capture issues early and track what needs attention.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-300">
            Customers can report order, payment, delivery or technical issues, while the page shows live report activity from your backend.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3" data-stagger>
          {summaryCards.map(({ label, value, icon: Icon, tone }) => (
            <div key={label} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className={`inline-flex rounded-2xl p-3 ${tone}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-3xl font-bold">{isLoading ? "..." : value}</p>
              <p className="mt-2 text-sm text-stone-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <form onSubmit={submitHandler} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur" data-reveal="fade">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-300" />
            <h2 className="text-2xl font-semibold">Submit a report</h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <input type="text" name="name" value={formData.name} onChange={changeHandler} placeholder="Your name" className={inputClassName} />
            <input type="email" name="email" value={formData.email} onChange={changeHandler} placeholder="Email address" className={inputClassName} />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <select name="issueType" value={formData.issueType} onChange={changeHandler} className={inputClassName}>
              {(reportData?.categories || defaultCategories).map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <select name="priority" value={formData.priority} onChange={changeHandler} className={inputClassName}>
              {(reportData?.priorities || defaultPriorities).map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <input type="text" name="orderId" value={formData.orderId} onChange={changeHandler} placeholder="Order ID (optional)" className={inputClassName} />
          </div>

          <div className="mt-4">
            <textarea
              name="description"
              value={formData.description}
              onChange={changeHandler}
              rows={7}
              placeholder="Describe the issue in detail"
              className={`${inputClassName} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-6 inline-flex rounded-2xl bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-amber-200"
          >
            {isPending ? "Submitting..." : "Submit Report"}
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur" data-reveal="fade">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-400">Recent Reports</p>
            <div className="mt-6 space-y-4">
              {(reportData?.recentReports || []).length === 0 && (
                <p className="text-sm text-stone-400">No reports submitted yet.</p>
              )}
              {(reportData?.recentReports || []).map((item) => (
                <div key={item._id} className="rounded-2xl border border-white/10 bg-black/10 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm font-semibold text-white">{item.issueType}</p>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase text-stone-300">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-stone-300">
                    {item.name}
                    {item.orderId ? ` | Order ${item.orderId}` : ""}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-amber-300">{item.priority}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-amber-400/20 bg-amber-400/10 p-8" data-reveal="fade">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200">Live Totals</p>
            <p className="mt-4 text-4xl font-bold text-white">{reportData?.totalReports || 0}</p>
            <p className="mt-2 text-sm text-stone-300">Total reports submitted through the store.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ReportPage;

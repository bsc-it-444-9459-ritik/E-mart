import Footer from "@/components/Footer";
import { useGetSiteContentHook, useSubmitContactHook } from "@/hooks/site.hook";
import { usePageMotion } from "@/hooks/usePageMotion";
import { useUserStore } from "@/store/userStore";
import { Clock3, Mail, MapPin, PhoneCall } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";

const inputClassName =
  "w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none";

const ContactUs = () => {
  const user = useUserStore((state) => state.user);
  const { data } = useGetSiteContentHook();
  const { mutate, isPending } = useSubmitContactHook();
  const pageRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      name: user?.name || "",
      email: user?.email || "",
    }));
  }, [user]);

  usePageMotion(pageRef, [data?.contact?.email]);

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
          subject: "",
          message: "",
        }));
      },
    });
  };

  const contact = data?.contact;
  const cards = [
    { icon: Mail, label: "Email", value: contact?.email || "support@emart.com" },
    { icon: PhoneCall, label: "Phone", value: contact?.phone || "+91 98765 43210" },
    { icon: MapPin, label: "Address", value: contact?.address || "Kolkata, India" },
    { icon: Clock3, label: "Support Hours", value: contact?.supportHours || "Mon - Sat, 9 AM - 7 PM" },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-stone-900" data-scroll-section>
      <section className="border-b border-stone-200 bg-[linear-gradient(140deg,#fff7ed_0%,#ffffff_50%,#f5f5f4_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8" data-reveal="hero">
          <span className="inline-flex rounded-full border border-orange-200 bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-900">
            Contact Us
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">We are here when your customers need help.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
            Send a message directly from the store and keep support requests organized in one place.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="space-y-5" data-stagger>
          {cards.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-[1.75rem] border border-stone-200 bg-stone-50 p-5">
              <Icon className="h-6 w-6 text-orange-700" />
              <p className="mt-4 text-sm font-semibold text-stone-900">{label}</p>
              <p className="mt-1 text-sm leading-6 text-stone-600">{value}</p>
            </div>
          ))}

          <div className="rounded-[1.75rem] bg-stone-900 p-6 text-stone-100">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-stone-400">Quick Help</p>
            <div className="mt-4 space-y-3">
              {(contact?.quickHelp || []).map((item) => (
                <p key={item} className="rounded-2xl bg-white/5 px-4 py-3 text-sm text-stone-200">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={submitHandler} className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm" data-reveal="fade">
          <h2 className="text-2xl font-semibold">Send us a message</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <input type="text" name="name" value={formData.name} onChange={changeHandler} placeholder="Your name" className={inputClassName} />
            <input type="email" name="email" value={formData.email} onChange={changeHandler} placeholder="Email address" className={inputClassName} />
          </div>
          <div className="mt-4">
            <input type="text" name="subject" value={formData.subject} onChange={changeHandler} placeholder="Subject" className={inputClassName} />
          </div>
          <div className="mt-4">
            <textarea
              name="message"
              value={formData.message}
              onChange={changeHandler}
              placeholder="How can we help?"
              rows={7}
              className={`${inputClassName} resize-none`}
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="mt-6 inline-flex rounded-2xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            {isPending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;

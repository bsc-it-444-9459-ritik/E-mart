import Footer from "@/components/Footer";
import { useGetSiteContentHook } from "@/hooks/site.hook";
import { usePageMotion } from "@/hooks/usePageMotion";
import { BadgeCheck, Headphones, PackageCheck, Users } from "lucide-react";
import React, { useRef } from "react";

const icons = [Users, PackageCheck, BadgeCheck, Headphones];

const AboutUs = () => {
  const { data, isLoading } = useGetSiteContentHook();
  const about = data?.about;
  const pageRef = useRef(null);

  usePageMotion(pageRef, [about?.stats?.length]);

  return (
    <div ref={pageRef} className="min-h-screen bg-stone-50 text-stone-900" data-scroll-section>
      <section className="border-b border-stone-200 bg-[radial-gradient(circle_at_top_left,_rgba(245,158,11,0.18),_transparent_35%),linear-gradient(135deg,#faf7f2_0%,#fefcf8_55%,#f5efe6_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="max-w-3xl" data-reveal="hero">
            <span className="inline-flex rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-900">
              About E-Mart
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              {about?.headline || "Shopping built around trust, speed and support."}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              {about?.description ||
                "We are building an online shopping experience that feels simple for customers and scalable for growing stores."}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4" data-stagger>
          {(about?.stats || []).map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <div key={item.label} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <Icon className="h-8 w-8 text-amber-700" />
                <p className="mt-4 text-3xl font-bold">{isLoading ? "..." : item.value}</p>
                <p className="mt-2 text-sm text-stone-500">{item.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 lg:grid-cols-[1.3fr_0.9fr] lg:px-8">
        <div className="rounded-[2rem] bg-stone-900 p-8 text-stone-100" data-reveal="fade">
          <h2 className="text-2xl font-semibold">Why customers choose us</h2>
          <div className="mt-8 space-y-4">
            {(about?.highlights || []).map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <BadgeCheck className="mt-0.5 h-5 w-5 text-amber-300" />
                <p className="text-sm leading-6 text-stone-200">{point}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm" data-reveal="fade">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">Our promise</p>
          <h2 className="mt-4 text-2xl font-semibold">Better shopping, fewer headaches</h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            From product discovery to issue resolution, every step in E-Mart is designed to reduce friction
            and keep customers informed.
          </p>
          <div className="mt-8 grid gap-4">
            <div className="rounded-2xl bg-stone-100 p-4">
              <p className="text-sm font-semibold text-stone-900">Fast support</p>
              <p className="mt-1 text-sm text-stone-600">Real-time contact and reporting channels for customer issues.</p>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-900">Dynamic insights</p>
              <p className="mt-1 text-sm text-amber-800">Live business and support metrics pulled from your backend.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;

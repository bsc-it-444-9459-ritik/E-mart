import React, { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Headphones, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import FeaturedProducts from './FeaturedProducts'
import { useGetFeaturedProcut } from '@/hooks/product.hook'
import Footer from '@/components/Footer'
import CustomerReview from '@/components/CustomerReview'
import { usePageMotion } from '@/hooks/usePageMotion'

const Home = () => {
  const { data } = useGetFeaturedProcut()
  const pageRef = useRef(null)

  usePageMotion(pageRef, [data?.length])

  const stats = useMemo(
    () => [
      { label: 'Featured picks', value: data?.length || 0 },
      { label: 'Fast support', value: '24/7' },
      { label: 'Secure checkout', value: '100%' },
    ],
    [data?.length]
  )

  const valueProps = [
    {
      icon: Truck,
      title: 'Quick fulfillment',
      description: 'Streamlined ordering, delivery visibility and reliable follow-up.',
    },
    {
      icon: ShieldCheck,
      title: 'Trusted purchases',
      description: 'Clean checkout flow with clear pricing and dependable product quality.',
    },
    {
      icon: Headphones,
      title: 'Responsive support',
      description: 'Contact and report tools built directly into the shopping experience.',
    },
  ]

  return (
    <div ref={pageRef} className='min-h-screen' data-scroll-section>
      <section className='hero-surface border-b border-stone-200/80'>
        <div className='section-shell grid gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-24'>
          <div data-reveal='hero'>
            <span className='inline-flex rounded-full border border-amber-300/60 bg-white/75 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-amber-800'>
              Premium Everyday Shopping
            </span>
            <h1 className='mt-6 max-w-3xl text-5xl font-bold leading-tight text-stone-950 sm:text-6xl'>
              Your storefront now feels sharper, smoother and more alive.
            </h1>
            <p className='mt-6 max-w-2xl text-lg leading-8 text-stone-600'>
              Explore curated products, polished interactions, and a refined shopping flow powered by better styling, GSAP transitions and locomotive smooth scrolling.
            </p>

            <div className='mt-8 flex flex-wrap gap-4'>
              <Link to='/product' className='warm-button'>
                Shop now
                <ArrowRight className='ml-2 h-4 w-4' />
              </Link>
              <Link to='/contact' className='outline-button'>
                Contact support
              </Link>
            </div>

            <div className='mt-10 grid max-w-2xl gap-4 sm:grid-cols-3'>
              {stats.map((item) => (
                <div key={item.label} className='glass-panel rounded-[1.5rem] px-5 py-4'>
                  <p className='text-2xl font-bold text-stone-950'>{item.value}</p>
                  <p className='mt-1 text-sm text-stone-600'>{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal='fade' className='relative'>
            <div className='soft-card overflow-hidden p-4'>
              <div className='relative overflow-hidden rounded-[1.6rem] bg-stone-900'>
                <img src='/img.jpg' className='h-[520px] w-full object-cover opacity-90' alt='E-Mart shopping experience' data-parallax />
                <div className='absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent' />
                <div className='absolute bottom-0 left-0 right-0 p-6 text-white'>
                  <p className='inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-amber-200'>
                    New Look
                  </p>
                  <h2 className='mt-4 text-3xl font-bold'>Designed for fast discovery and cleaner conversion.</h2>
                </div>
              </div>
            </div>
            <div className='absolute -bottom-6 -left-4 hidden max-w-xs rounded-[1.5rem] border border-stone-200/80 bg-white/85 p-5 shadow-[0_20px_50px_rgba(28,25,23,0.12)] lg:block'>
              <div className='flex items-center gap-3'>
                <Sparkles className='h-5 w-5 text-amber-700' />
                <p className='text-sm font-semibold text-stone-900'>Fresh interface system</p>
              </div>
              <p className='mt-3 text-sm leading-6 text-stone-600'>
                Richer textures, warmer tones and smoother transitions across the storefront.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='section-shell py-16 lg:py-20'>
        <div className='mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between' data-reveal='fade'>
          <div>
            <span className='text-sm font-semibold uppercase tracking-[0.26em] text-stone-500'>Why E-Mart</span>
            <h2 className='mt-3 text-4xl font-bold text-stone-950'>Built to feel trustworthy at every click.</h2>
          </div>
          <p className='max-w-2xl text-sm leading-7 text-stone-600'>
            Better spacing, stronger contrast, softer cards and guided motion give your project a more professional shopping identity.
          </p>
        </div>

        <div className='grid gap-6 lg:grid-cols-3' data-stagger>
          {valueProps.map(({ icon: Icon, title, description }) => (
            <div key={title} className='soft-card p-7'>
              <div className='inline-flex rounded-2xl bg-amber-100 p-3 text-amber-800'>
                <Icon className='h-6 w-6' />
              </div>
              <h3 className='mt-5 text-2xl font-bold text-stone-950'>{title}</h3>
              <p className='mt-3 text-sm leading-7 text-stone-600'>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='section-shell pb-10'>
        <div className='mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between' data-reveal='fade'>
          <div>
            <span className='text-sm font-semibold uppercase tracking-[0.26em] text-stone-500'>Featured Collection</span>
            <h2 className='mt-3 text-4xl font-bold text-stone-950'>Spotlight products with a cleaner premium card style.</h2>
          </div>
          <Link to='/product' className='inline-flex items-center gap-2 text-sm font-semibold text-stone-700 hover:text-amber-700'>
            View full catalog
            <ArrowRight className='h-4 w-4' />
          </Link>
        </div>

        <div className='grid gap-6 sm:grid-cols-2 xl:grid-cols-4' data-stagger>
          {data?.map((item) => (
            <FeaturedProducts key={item._id} item={item} />
          ))}
        </div>
      </section>

      <section className='section-shell py-10' data-reveal='fade'>
        <div className='rounded-[2rem] bg-stone-900 px-8 py-10 text-white lg:flex lg:items-center lg:justify-between'>
          <div>
            <span className='inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-amber-200'>
              <BadgeCheck className='h-4 w-4' />
              Better storefront experience
            </span>
            <h2 className='mt-5 max-w-2xl text-3xl font-bold'>From browsing to support, the whole project now has a stronger front-end presence.</h2>
          </div>
          <Link to='/report' className='mt-6 inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-300 lg:mt-0'>
            Open report center
          </Link>
        </div>
      </section>

      <div data-reveal='fade'>
        <CustomerReview />
      </div>

      <Footer />
    </div>
  )
}

export default Home

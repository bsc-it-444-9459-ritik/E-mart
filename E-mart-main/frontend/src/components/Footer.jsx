import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='mt-16 border-t border-stone-300/70 bg-stone-950 text-stone-300'>
      <div className='section-shell py-14'>
        <div className='grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr]'>
          <div>
            <span className='inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200'>
              E-Mart
            </span>
            <h2 className='mt-5 text-3xl font-bold text-white'>Modern shopping with cleaner design and faster support.</h2>
            <p className='mt-4 max-w-md text-sm leading-7 text-stone-400'>
              Discover products, track support requests, and keep customers engaged through a storefront that feels premium from the first scroll.
            </p>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.25em] text-stone-500'>Navigate</h3>
            <div className='mt-5 flex flex-col gap-3 text-sm'>
              <Link to='/' className='hover:text-white'>Home</Link>
              <Link to='/product' className='hover:text-white'>Products</Link>
              <Link to='/about' className='hover:text-white'>About Us</Link>
              <Link to='/report' className='hover:text-white'>Report Center</Link>
            </div>
          </div>

          <div>
            <h3 className='text-sm font-semibold uppercase tracking-[0.25em] text-stone-500'>Support</h3>
            <div className='mt-5 flex flex-col gap-3 text-sm'>
              <Link to='/contact' className='hover:text-white'>Contact Us</Link>
              <Link to='/report' className='hover:text-white'>Raise Issue</Link>
              <Link to='/profile' className='hover:text-white'>Profile</Link>
              <Link to='/cart' className='hover:text-white'>Cart</Link>
            </div>
          </div>

          <div className='soft-card bg-white/5 p-6'>
            <h3 className='text-sm font-semibold uppercase tracking-[0.25em] text-stone-400'>Newsletter</h3>
            <p className='mt-4 text-sm leading-6 text-stone-300'>
              Receive updates on launches, deals and support improvements.
            </p>
            <form className='mt-5 space-y-3'>
              <input
                type='email'
                placeholder='Enter your email'
                className='w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-amber-400/60 focus:outline-none'
              />
              <button
                type='submit'
                className='w-full rounded-2xl bg-amber-400 px-4 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-300'
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className='border-t border-white/10'>
        <div className='section-shell flex flex-col gap-4 py-5 text-sm text-stone-500 md:flex-row md:items-center md:justify-between'>
          <p>Copyright {currentYear} E-Mart. All rights reserved.</p>
          <div className='flex flex-wrap gap-5'>
            <Link to='/contact' className='hover:text-white'>Privacy</Link>
            <Link to='/about' className='hover:text-white'>Terms</Link>
            <Link to='/report' className='hover:text-white'>Support</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

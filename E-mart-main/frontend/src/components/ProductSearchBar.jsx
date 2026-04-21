import React from 'react'

const ProductSearchBar = ({ searchInput, setsearchInput, onSearchSubmit }) => {
  return (
    <div className='border-b border-stone-200 bg-[linear-gradient(180deg,rgba(255,251,235,0.95)_0%,rgba(255,255,255,0.92)_100%)]'>
      <div className='section-shell py-14'>
        <div className='mx-auto max-w-3xl text-center'>
          <span className='inline-flex rounded-full border border-stone-300 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-stone-600'>
            Product Discovery
          </span>
          <h1 className='mt-5 text-4xl font-bold text-stone-950'>Find the right product faster.</h1>

          <form onSubmit={onSearchSubmit} className='glass-panel mt-8 flex flex-col gap-3 rounded-[1.75rem] p-3 sm:flex-row'>
            <input
              type='text'
              placeholder='Search products, categories or style...'
              className='min-h-14 flex-1 rounded-[1.2rem] border border-stone-200 bg-white px-5 text-base text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none'
              value={searchInput}
              onChange={(e) => setsearchInput(e.target.value)}
            />
            <button
              type='submit'
              className='min-h-14 rounded-[1.2rem] bg-stone-900 px-8 text-sm font-semibold text-white hover:bg-amber-700'
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProductSearchBar

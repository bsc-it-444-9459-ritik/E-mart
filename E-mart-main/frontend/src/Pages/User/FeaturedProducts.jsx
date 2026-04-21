import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const FeaturedProducts = ({ item }) => {
  return (
    <div className='soft-card group flex h-full flex-col overflow-hidden'>
      <div className='relative overflow-hidden rounded-t-[1.75rem] bg-gradient-to-br from-amber-50 via-stone-50 to-white p-8'>
        <div className='absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500'>
          {item?.category}
        </div>
        <img
          src={item?.image}
          className='h-64 w-full object-contain transition-transform duration-500 group-hover:scale-105'
          alt={item?.name || 'Product'}
        />
      </div>

      <div className='flex flex-1 flex-col justify-between p-6'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.24em] text-stone-500'>Featured item</p>
          <h3 className='mt-3 line-clamp-2 text-2xl font-bold text-stone-950'>{item?.name}</h3>
          <p className='mt-4 text-3xl font-bold text-amber-700'>${item?.price}</p>
        </div>

        <Link
          to={`/product/${item?._id}`}
          className='mt-6 inline-flex items-center justify-between rounded-full border border-stone-200 bg-stone-950 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700'
        >
          View product
          <ArrowUpRight className='h-4 w-4' />
        </Link>
      </div>
    </div>
  )
}

export default FeaturedProducts

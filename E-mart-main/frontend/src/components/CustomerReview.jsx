import React, { useMemo, useState } from 'react'
import { MessageSquareQuote, ShieldCheck, Star } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    date: "2025-11-28",
    title: "Excellent quality!",
    comment: "The product exceeded my expectations. Great quality and fast delivery. Highly recommended!",
    verified: true,
    helpful: 24,
  },
  {
    id: 2,
    name: "Priya Patel",
    rating: 4,
    date: "2025-11-25",
    title: "Good value for money",
    comment: "Overall satisfied with the purchase. The fit is perfect and the material is comfortable.",
    verified: true,
    helpful: 18,
  },
  {
    id: 3,
    name: "Amit Kumar",
    rating: 5,
    date: "2025-11-20",
    title: "Amazing product",
    comment: "This is my second purchase from this store. Never disappointed with the quality and service.",
    verified: true,
    helpful: 32,
  },
  {
    id: 4,
    name: "Sneha Reddy",
    rating: 4,
    date: "2025-11-15",
    title: "Pretty good",
    comment: "Nice product, delivery was on time. Only minor issue was the packaging could be better.",
    verified: false,
    helpful: 12,
  },
]

const renderStars = (rating) => {
  return [...Array(5)].map((_, index) => (
    <Star
      key={index}
      className={`h-4 w-4 ${index < rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
    />
  ))
}

const CustomerReview = () => {
  const [filter, setFilter] = useState('all')

  const totalReviews = reviews.length
  const averageRating = useMemo(
    () => (reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews).toFixed(1),
    [totalReviews]
  )

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) =>
    reviews.filter((review) => review.rating === rating).length
  )

  const filteredReviews =
    filter === 'all' ? reviews : reviews.filter((review) => review.rating === parseInt(filter))

  return (
    <section className='section-shell py-16 lg:py-20'>
      <div className='mb-10 text-center'>
        <span className='inline-flex rounded-full border border-stone-300 bg-white/75 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-stone-600'>
          Customer Voice
        </span>
        <h2 className='mt-5 text-4xl font-bold text-stone-950 md:text-5xl'>Real reviews with a more refined presentation.</h2>
        <p className='mt-3 text-sm text-stone-600'>See what customers are saying about quality, service and delivery.</p>
      </div>

      <div className='grid gap-8 lg:grid-cols-[0.92fr_1.08fr]'>
        <div className='soft-card h-fit p-7 lg:sticky lg:top-24'>
          <div className='rounded-[1.5rem] bg-stone-950 p-6 text-white'>
            <p className='text-5xl font-bold'>{averageRating}</p>
            <div className='mt-3 flex items-center justify-center gap-1 lg:justify-start'>
              {renderStars(Math.round(averageRating))}
            </div>
            <p className='mt-3 text-sm text-stone-300'>Based on {totalReviews} reviews</p>
          </div>

          <div className='mt-6 space-y-3'>
            {[5, 4, 3, 2, 1].map((rating, index) => {
              const count = ratingCounts[index]
              const percentage = (count / totalReviews) * 100

              return (
                <button
                  key={rating}
                  onClick={() => setFilter(rating.toString())}
                  className='flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left hover:bg-stone-100'
                >
                  <span className='w-6 text-sm font-semibold text-stone-700'>{rating}</span>
                  <Star className='h-4 w-4 fill-amber-400 text-amber-400' />
                  <div className='h-2 flex-1 overflow-hidden rounded-full bg-stone-200'>
                    <div className='h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-600' style={{ width: `${percentage}%` }} />
                  </div>
                  <span className='w-8 text-right text-sm text-stone-500'>{count}</span>
                </button>
              )
            })}
          </div>

          <div className='mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1'>
            <button
              onClick={() => setFilter('all')}
              className='rounded-full border border-stone-300 px-4 py-3 text-sm font-semibold text-stone-700 hover:border-stone-900 hover:text-stone-900'
            >
              Show all reviews
            </button>
            <button className='rounded-full bg-amber-500 px-4 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-400'>
              Write a review
            </button>
          </div>
        </div>

        <div className='space-y-6'>
          {filteredReviews.length === 0 ? (
            <div className='soft-card p-10 text-center'>
              <p className='text-stone-600'>No reviews found for this rating.</p>
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review.id} className='soft-card p-6'>
                <div className='flex flex-col gap-4 border-b border-stone-200 pb-5 sm:flex-row sm:items-start sm:justify-between'>
                  <div className='flex items-center gap-4'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-full bg-stone-900 text-sm font-bold text-amber-200'>
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className='flex flex-wrap items-center gap-2'>
                        <h3 className='text-lg font-bold text-stone-950'>{review.name}</h3>
                        {review.verified && (
                          <span className='inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700'>
                            <ShieldCheck className='h-3.5 w-3.5' />
                            Verified
                          </span>
                        )}
                      </div>
                      <p className='mt-1 text-sm text-stone-500'>
                        {new Date(review.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-1'>{renderStars(review.rating)}</div>
                </div>

                <div className='pt-5'>
                  <h4 className='text-2xl font-bold text-stone-950'>{review.title}</h4>
                  <p className='mt-3 text-sm leading-7 text-stone-600'>{review.comment}</p>
                </div>

                <div className='mt-6 flex flex-wrap items-center gap-4 border-t border-stone-200 pt-4 text-sm text-stone-600'>
                  <button className='inline-flex items-center gap-2 hover:text-stone-900'>
                    <MessageSquareQuote className='h-4 w-4' />
                    Helpful ({review.helpful})
                  </button>
                  <button className='hover:text-stone-900'>Report feedback</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default CustomerReview

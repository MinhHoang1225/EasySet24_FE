import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '@/components/common/SearchBar';
import { RoomSearchFormValues } from '@/types'; 
import { Button } from '@/components/ui/button';
import clsx from 'clsx';

const offers = [
  { img: './public/assets/images/offer-1.png', label: 'Loyalty Discounts', colSpan: 3 },
  { img: './public/assets/images/offer-2.png', label: 'Early Booking Discounts', colSpan: 6 },
  { img: './public/assets/images/offer-3.png', label: 'Last-Minute Deals', colSpan: 3 },
  { img: './public/assets/images/offer-4.png', label: 'Family Packages', colSpan: 3 },
  {
    img: './public/assets/images/offer-5.png',
    label: 'Birthday Or Anniversary Specials',
    colSpan: 6,
  },
  { img: './public/assets/images/offer-6.png', label: 'Referral Programs', colSpan: 3 },
];

const comparisonItems = [
  {
    image: './public/assets/images/compare-left.png',
    title:
      'Booking offers with the highest reviews. Cheshire Hotels, offering a benchmark to an exceptional quality.',
  },
  {
    image: './public/assets/images/compare-right.png',
    title: 'Ring in the New Year with iconic moments and unforgettable memories in New York City.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const handleSearch = useCallback(
    (params: RoomSearchFormValues) => {
      console.log('Search Params:', params);
      const queryString = new URLSearchParams({
        people: params.people.toString(), 
        room_type: params.room_type,
        check_in: params.check_in.toISOString(),
        check_out: params.check_out.toISOString(),
      }).toString();
      console.log('Query String:', queryString);
      navigate(`/rooms?${queryString}`);
    },
    [navigate]
  );

  return (
    <div className="font-sans text-gray-800">
      <SearchBar onSearch={handleSearch} />

      <section className="banner-hotel-search relative h-[400px] md:h-[600px] bg-cover bg-center bg-[url('/assets/images/banner-hotel-search.png')]">
        <div className="absolute inset-0 flex flex-col justify-between text-white bg-black bg-opacity-30">
          <div className="flex flex-col items-center justify-center mt-20 text-center">
            <h2 className="mb-4 text-2xl font-bold text-black md:text-4xl">Why Choose Us?</h2>
            <button className="px-6 py-2 text-white rounded-md bg-root-primary-500 hover:bg-root-primary-600">
              Explore More ➜
            </button>
          </div>
          <div className="flex justify-center w-full mb-8">
            <h1 className="text-4xl text-center md:text-6xl">Exclusive Hotel Search!</h1>
          </div>
        </div>
      </section>

      <section className="px-6 special-offers-cards md:px-10">
        <img
          src="./public/assets/images/special-offers-cards.png"
          alt="Special Offers Cards"
          className="object-cover w-full h-full"
        />
      </section>

      <section className="px-6 py-10 special-offers md:px-10">
        <h3 className="mb-6 text-xl font-semibold">Special Offers</h3>
        <div className="grid grid-cols-12 gap-6">
          {offers.map((offer, idx) => (
            <div
              key={idx}
              className={clsx(
                'relative group overflow-hidden shadow hover:shadow-lg transition col-span-12',
                {
                  'sm:col-span-3': offer.colSpan === 3,
                  'sm:col-span-6': offer.colSpan === 6,
                }
              )}
            >
              <img
                src={offer.img}
                alt={offer.label}
                className="w-full h-[180px] sm:h-[200px] md:h-[220px] object-cover"
              />
              <Button className="absolute px-3 py-1 text-sm text-white transition bg-blue-600 rounded bottom-3 left-3 hover:bg-blue-700">
                {offer.label}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-10 make-a-comparison md:px-10">
        <h3 className="mb-6 text-xl font-semibold">Make A Comparison</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {comparisonItems.map((item, index) => (
            <div key={index} className="relative overflow-hidden rounded shadow">
              <img
                src={item.image}
                alt={`Compare ${index + 1}`}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 flex items-end p-4 bg-black/30">
                <p className="p-6 text-sm font-semibold text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="back-review-card">
        <img
          src="./public/assets/images/back-review-card.png"
          className="w-full"
          alt="Back Review Card"
        />
      </section>
    </div>
  );
}

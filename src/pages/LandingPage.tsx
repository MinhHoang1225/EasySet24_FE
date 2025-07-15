import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/common/SearchBar';
import { SearchParams } from '@/types';
import { Button } from '@/components/ui/button';
import bannerLandingPage from '../assets/images/banner-hotel-search.png';
import compareLeft from '../assets/images/compare-left.png';
import compareRight from '../assets/images/compare-right.png';
import backReviewCard from '../assets/images/back-review-card.png';
import specialOffersCards from '@/assets/images/special-offers-cards.png';
import offer1 from '@/assets/images/offer-1.png';
import offer2 from '@/assets/images/offer-2.png';
import offer3 from '@/assets/images/offer-3.png';
import offer4 from '@/assets/images/offer-4.png';
import offer5 from '@/assets/images/offer-5.png';
import offer6 from '@/assets/images/offer-6.png';
import clsx from 'clsx';
import { RoomSearchFormValues } from '@/components/common/SearchBar';

const specialOffers = [
  { img: offer1, label: 'Loyalty Discounts', colSpan: 3 },
  { img: offer2, label: 'Early Booking Discounts', colSpan: 6 },
  { img: offer3, label: 'Last-Minute Deals', colSpan: 3 },
  { img: offer4, label: 'Family Packages', colSpan: 3 },
  { img: offer5, label: 'Birthday Or Anniversary Specials', colSpan: 6 },
  { img: offer6, label: 'Referral Programs', colSpan: 3 },
];

export default function HotelLandingPage() {
  const navigate = useNavigate();
  const buildQueryParams = (params: SearchParams): string => {
    const query = new URLSearchParams({
      max_people: params.max_people.toString(),
      room_type: params.room_type,
      deal: params.deal || '',
      check_in: params.check_in.toISOString(),
      check_out: params.check_out.toISOString(),
    });
    return query.toString();
  };

const handleSearch = useCallback(
  (params: RoomSearchFormValues) => {
    console.log("Search Params:", params);
    const queryString = new URLSearchParams({
      people: params.adults.toString(),
      room_type: params.room_type,
      deal: params.deal || '',
      check_in: params.check_in.toISOString(),
      check_out: params.check_out.toISOString(),
    }).toString();
    console.log("Query String:", queryString);
    navigate(`/search?${queryString}`);
  },
  [navigate]
);

  return (
    <div className="text-gray-800 font-sans">
      <SearchBar onSearch={handleSearch} />

      <section
        className="banner-hotel-search relative h-[400px] md:h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerLandingPage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30 text-white flex flex-col justify-between">
          <div className="flex flex-col items-center justify-center text-center mt-20">
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-black">Why Choose Us?</h2>
            <button className="bg-root-primary-500 hover:bg-root-primary-600 text-white px-6 py-2 rounded-md">
              Explore More ➜
            </button>
          </div>
          <div className="w-full flex justify-center mb-8">
            <h1 className="text-4xl md:text-6xl text-center">Exclusive Hotel Search!</h1>
          </div>
        </div>
      </section>

      <section className="special-offers-cards px-6 md:px-10">
        <img
          src={specialOffersCards}
          alt="Special Offers Cards"
          className="object-cover w-full h-full"
        />
      </section>

      <section className="special-offers py-10 px-6 md:px-10">
        <h3 className="text-xl font-semibold mb-6">Special Offers</h3>
        <div className="grid grid-cols-12 gap-6">
          {specialOffers.map((offer, idx) => (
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
              <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                {offer.label}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="make-a-comparison py-10 px-6 md:px-10">
        <h3 className="text-xl font-semibold mb-6">Make A Comparison</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[compareLeft, compareRight].map((img, index) => (
            <div key={index} className="relative rounded overflow-hidden shadow">
              <img
                src={img}
                alt={`Compare ${index + 1}`}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                <p className="text-white text-sm font-semibold p-6">
                  {index === 0
                    ? 'Booking offers with the highest reviews. Cheshire Hotels, offering a benchmark to an exceptional quality.'
                    : 'Ring in the New Year with iconic moments and unforgettable memories in New York City.'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="back-review-card">
        <img src={backReviewCard} className="w-full" alt="Back Review Card" />
      </section>
    </div>
  );
}

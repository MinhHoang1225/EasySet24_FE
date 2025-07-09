import React from 'react';
import SearchBar from '../components/common/SearchBar';
import bannerLandingPage from '../assets/images/banner-hotel-search.png';
import compareLeft from '../assets/images/compare-left.png';
import compareRight from '../assets/images/compare-right.png';
import backReviewCard from '../assets/images/back-review-card.png';
import { Button } from '@/components/ui/button';
import specialOffersCards from '../assets/images/special-offers-cards.png'
import { specialOffers } from '../constants/index';

export default function HotelLandingPage() {
  return (
    <div className="text-gray-800 font-sans">
      <SearchBar />

      <section
        className="banner-hotel-search relative h-[400px] md:h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url(${bannerLandingPage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
          <button className="bg-root-primary-500 hover:bg-root-primary-600 text-white px-6 py-2 rounded-md">
            Explore More ➜
          </button>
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
            className={`col-span-12 md:col-span-${offer.colSpan} relative group overflow-hidden`}
          >
            <img
              src={offer.img}
              alt={offer.label}
              className="object-cover w-full h-full"
            />
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-root-primary-500 text-white rounded hover:bg-root-primary-600 transition">
              {offer.label} ➜
            </Button>
          </div>
        ))}
      </div>
    </section>

      <section className="make-a-comparison py-10 px-6 md:px-10">
        <h3 className="text-xl font-semibold mb-6">Make A Comparison</h3>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              img: compareLeft,
              text: 'Booking offers with the highest reviews. Cheshire Hotels, offering a benchmark to an exceptional quality.',
            },
            {
              img: compareRight,
              text: 'Ring in the New Year with iconic moments and unforgettable memories in New York City.',
            },
          ].map((item, index) => (
            <div key={index} className="relative rounded overflow-hidden shadow">
              <img
                src={item.img}
                alt={`Compare ${index + 1}`}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                <p className="text-white text-sm font-semibold p-6">{item.text}</p>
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

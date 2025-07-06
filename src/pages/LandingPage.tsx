import React from 'react';
import SearchBar from '../components/common/SearchBar';
import bannerLandingPage from '../assets/images/banner-hotel-search.png';
import offer1 from '../assets/images/offer-1.png';
import offer2 from '../assets/images/offer-2.png';
import offer3 from '../assets/images/offer-3.png';
import offer4 from '../assets/images/offer-4.png';
import offer5 from '../assets/images/offer-5.png';
import offer6 from '../assets/images/offer-6.png';
import compareLeft from '../assets/images/compare-left.png';
import compareRight from '../assets/images/compare-right.png';
import backReviewCard from '../assets/images/back-review-card.png';
import { Button } from '@/components/ui/button';
import specialOffersCards from '../assets/images/special-offers-cards.png'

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
          <div className="col-span-12 md:col-span-3 relative group overflow-hidden">
            <img
              src={offer1}
              alt="Loyalty Discounts"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800">
              Loyalty Discounts ➜
            </Button>
          </div>

          <div className="col-span-12 md:col-span-6 relative">
            <img
              src={offer2}
              alt="Early Booking Discounts"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800 transition">
              Early Booking Discounts ➜
            </Button>
          </div>

          <div className="col-span-12 md:col-span-3 relative">
            <img
              src={offer3}
              alt="Last-Minute Deals"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800 transition">
              Last-Minute Deals ➜
            </Button>
          </div>

          <div className="col-span-12 md:col-span-3 relative">
            <img
              src={offer4}
              alt="Family Packages"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800">
              Family Packages ➜
            </Button>
          </div>

          <div className="col-span-12 md:col-span-6 relative">
            <img
              src={offer5}
              alt="Birthday Or Anniversary Specials"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800">
              Birthday Or Anniversary Specials ➜
            </Button>
          </div>

          <div className="col-span-12 md:col-span-3 relative">
            <img
              src={offer6}
              alt="Referral Programs"
              className="object-cover w-full h-full"
            />
            <div className="absolute"></div>
            <Button className="absolute bottom-3 left-3 text-sm px-3 py-1 bg-blue-700 text-white rounded hover:bg-blue-800">
              Referral Programs ➜
            </Button>
          </div>
        </div>
      </section>

      <section className="make-a-comprasion py-10 px-6 md:px-10">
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

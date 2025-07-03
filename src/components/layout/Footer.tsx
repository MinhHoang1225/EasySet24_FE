import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import America from '../../assets/images/american-express.png';
import Paypal from '../../assets/images/paypal.png';
import Visa from '../../assets/images/visa-card.png';
import Master from '../../assets/images/master-card.png';
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Send,
  Mail,
  MailOpen,
  Copyright,
  MapPinHouse,
  PhoneCall,
} from 'lucide-react';
import { Input } from '../ui/input';

const SocialIcons = () => (
  <div className="flex space-x-4 text-root-primary-500 text-2xl gap-3">
    <NavLink to="https://linkedin.com" target="_blank">
      <Linkedin />
    </NavLink>
    <NavLink to="https://gmail.com" target="_blank">
      <Send />
    </NavLink>
    <NavLink to="https://twitter.com" target="_blank">
      <Twitter />
    </NavLink>
    <NavLink to="https://facebook.com" target="_blank">
      <Facebook />
    </NavLink>
    <NavLink to="https://instagram.com" target="_blank">
      <Instagram />
    </NavLink>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-neutral-100 w-full max-w-7xl mx-auto">
      <div className="px-4 md:px-10">
        <div className="flex flex-wrap justify-between gap-6 mt-12">
          {[
            {
              title: 'About Us',
              items: ['Our Story', 'Work with us', 'Press & Media', 'Privacy & Security'],
            },
            {
              title: 'We Offer',
              items: ['Trip Sponsorship', 'Best Deals', 'Last Minutes Flights', 'AI-Driven Search'],
            },
            {
              title: 'Headquarters',
              items: ['EngLand', 'France', 'Canada', 'Iceland'],
            },
            {
              title: 'Travel Blogs',
              items: [
                'Bali Travel Guide',
                'Sri Travel Guide',
                'Peru Travel Guide',
                'Swiss Travel Guide',
              ],
            },
            {
              title: 'Activities',
              items: ['Tour Leading', 'Cruising & Sailing', 'Camping', 'Kayaking'],
            },
            {
              title: 'Service',
              items: ['Report Error', 'Ask Online', 'Travel Insurance'],
            },
          ].map((section, index) => (
            <ul key={index} className="flex flex-col gap-2 min-w-140">
              <p className="font-bold">{section.title}</p>
              {section.items.map((item, i) => (
                <NavLink to="" key={i}>
                  {item}
                </NavLink>
              ))}
            </ul>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center mt-10">
          <div className="flex gap-4 flex-wrap justify-center">
            <NavLink to="https://visa.com">
              {' '}
              <img src={Visa} alt="visa Card" className="w-88 h-48" />
            </NavLink>
            <NavLink to="https://america express.com">
              <img src={America} alt="america express" className="w-88 h-48" />
            </NavLink>
            <NavLink to="https://master.com">
              <img src={Master} alt="master card" className="w-88 h-48" />
            </NavLink>
            <NavLink to="https://paypal.com">
              <img src={Paypal} alt="paypal" className="w-88 h-48" />
            </NavLink>
          </div>

          <div>
            <SocialIcons />
          </div>

          <div className=" flex flex-col justify-center">
            {/* <span className="text-sm font-semibold">Email</span> */}
            <div className="flex items-center gap-2 bg-white p-2 rounded-sm text-neutral-400 mt-1 border border-gray-300 border-solid">
              <Mail />
              <Input
                className="w-full sm:w-300 text-black border-none"
                type="text"
                placeholder="Enter your email"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-neutral-300 flex flex-col md:flex-row md:flex-wrap items-center justify-between text-sm mt-3 p-5 px-9 gap-4">
        <div className="flex items-center gap-1">
          <Copyright className="w-5 h-5 text-root-primary-500" />
          <p>Copyright EasySet24</p>
        </div>

        <div className="flex items-center gap-1">
          <MailOpen className="w-5 h-5 text-root-primary-500" />
          <p>easyset24@gmail.com</p>
        </div>

        <div className="text-center font-bold">
          "EasySet24: Seamless Journeys, Unrivalled Travel Wisdom!"
        </div>

        <div className="flex items-center gap-1">
          <MapPinHouse className="w-5 h-5 text-root-primary-500" />
          <p>123 Oxford Street, London</p>
        </div>

        <div className="flex items-center gap-1">
          <PhoneCall className="w-5 h-5 text-root-primary-500" />
          <p>+44 20 7123 4567</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

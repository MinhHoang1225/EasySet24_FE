// Footer.tsx

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import America from '@/assets/images/american-express.png';
import Paypal from '@/assets/images/paypal.png';
import Visa from '@/assets/images/visa-card.png';
import Master from '@/assets/images/master-card.png';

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
  type LucideIcon,
} from 'lucide-react';

type FooterSection = { title: string; items: string[] };
export const footerSections: FooterSection[] = [
  {
    title: 'About Us',
    items: ['Our Story', 'Work with us', 'Press & Media', 'Privacy & Security'],
  },
  {
    title: 'We Offer',
    items: ['Trip Sponsorship', 'Best Deals', 'Last Minutes Flights', 'AI-Driven Search'],
  },
  { title: 'Headquarters', items: ['England', 'France', 'Canada', 'Iceland'] },
  {
    title: 'Travel Blogs',
    items: ['Bali Travel Guide', 'Sri Travel Guide', 'Peru Travel Guide', 'Swiss Travel Guide'],
  },
  { title: 'Activities', items: ['Tour Leading', 'Cruising & Sailing', 'Camping', 'Kayaking'] },
  { title: 'Service', items: ['Report Error', 'Ask Online', 'Travel Insurance'] },
];

export const socialLinks: { icon: LucideIcon; href: string }[] = [
  { icon: Linkedin, href: '#' },
  { icon: Send, href: '#' },
  { icon: Twitter, href: '#' },
  { icon: Facebook, href: '#' },
  { icon: Instagram, href: '#' },
];

export const paymentLogos: { src: string; alt: string }[] = [
  { src: Visa, alt: 'Visa card' },
  { src: America, alt: 'American Express' },
  { src: Master, alt: 'MasterCard' },
  { src: Paypal, alt: 'PayPal' },
];

export const bottomInfos: { icon: LucideIcon; text: string }[] = [
  { icon: Copyright, text: 'Copyright EasySet24' },
  { icon: MailOpen, text: 'easyset24@gmail.com' },
  { icon: MapPinHouse, text: '123 Oxford Street, London' },
  { icon: PhoneCall, text: '+44 20 7123 4567' },
];

const SocialIcons = () => (
  <div className="flex gap-3 text-root-primary-500 text-2xl">
    {socialLinks.map(({ icon: Icon, href }) => (
      <NavLink key={href} to={href} target="_blank" rel="noopener noreferrer">
        <Icon />
      </NavLink>
    ))}
  </div>
);

const Footer = () => {
  return (
    <footer className="w-full bg-neutral-100">
      <div className="mx-auto max-w-7xl px-4 md:px-10">
        <div className="mt-12 flex flex-wrap justify-between gap-6">
          {footerSections.map(({ title, items }) => (
            <ul key={title} className="flex min-w-140 flex-col gap-2">
              <li className="font-bold">{title}</li>
              {items.map((item) => (
                <li key={item}>
                  <NavLink to="#">{item}</NavLink>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="flex flex-wrap justify-center gap-4">
            {paymentLogos.map(({ src, alt }) => (
              <NavLink key={alt} to="#">
                <img src={src} alt={alt} className="h-12 w-26" />
              </NavLink>
            ))}
          </div>

          <SocialIcons />

          <div className="flex flex-col">
            <div className="mt-1 flex items-center gap-2 rounded-sm border border-gray-300 bg-white p-2 text-neutral-400">
              <Mail />
              <Input
                className="w-full text-black sm:w-300 border-none"
                type="email"
                placeholder="Enter your email"
              />
              <Button type="button">Subscribe</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-col items-center gap-4 bg-neutral-300 p-5 px-9 text-sm md:flex-row md:flex-wrap md:justify-between">
        {bottomInfos.slice(0, 1).map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-1">
            <Icon className="h-5 w-5 text-root-primary-500" />
            <p>{text}</p>
          </div>
        ))}

        <div className="text-center font-bold">
          "EasySet24: Seamless Journeys, Unrivalled Travel Wisdom!"
        </div>

        {bottomInfos.slice(1).map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-1">
            <Icon className="h-5 w-5 text-root-primary-500" />
            <p>{text}</p>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;

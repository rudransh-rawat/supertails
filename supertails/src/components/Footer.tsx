import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PetCategory } from '../types';

interface FooterProps {
  onSelectCategory: (category: PetCategory) => void;
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onSelectCategory, onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-mint-50 rounded-t-[2.75rem] sm:rounded-t-[3.5rem]">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-mint-300/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-tangerine-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10 pt-16 sm:pt-20 pb-10">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 pb-14 border-b border-mint-50/12">
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-sm text-[0.94rem] leading-relaxed text-mint-100/75">
              Curated, vet-approved everyday essentials for dogs, cats, rabbits, and pet snails — delivered plastic-free across India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('reviews');
                }}
                aria-label="Supertails Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-50/10 text-mint-50 transition hover:bg-tangerine-500"
              >
                <Instagram className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </a>
              <a
                href="#reviews"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('reviews');
                }}
                aria-label="Supertails YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-50/10 text-mint-50 transition hover:bg-tangerine-500"
              >
                <Youtube className="h-[18px] w-[18px]" />
              </a>
              <a
                href="mailto:hello@supertails.example"
                aria-label="Email Supertails"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-50/10 text-mint-50 transition hover:bg-tangerine-500"
              >
                <Mail className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <div className="rounded-[2rem] bg-forest-950/60 p-6 sm:p-8 ring-1 ring-mint-50/10">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-[-0.025em]">
                Get 10% off your first tail-wagging box
              </h3>
              <p className="mt-1.5 text-sm text-mint-100/70">
                Seasonal drops, exotic habitat tips, and weekend treats — zero spam, ever.
              </p>

              {subscribed ? (
                <div className="mt-5 flex items-center gap-2.5 rounded-2xl bg-mint-300/15 px-4 py-3.5 text-sm font-bold text-mint-300 ring-1 ring-mint-300/30">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>You’re in! Welcome to the Supertails Pack. Use code PAWS10.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-5 flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 rounded-full bg-mint-50/10 px-5 py-3.5 text-sm font-medium text-white placeholder:text-mint-100/45 ring-1 ring-mint-50/15 focus:outline-none focus:ring-2 focus:ring-tangerine-500"
                  />
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-tangerine-500 px-6 py-3.5 text-sm font-bold text-white shadow-orange transition hover:bg-tangerine-600 whitespace-nowrap"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-mint-300">
              Shop by Pet
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-100/75">
              {(['dogs', 'cats', 'rabbits', 'snails'] as const).map((pet) => (
                <li key={pet}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(pet)}
                    className="capitalize transition hover:text-tangerine-400"
                  >
                    {pet}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-mint-300">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-100/75">
              {[
                { label: 'Bestsellers', id: 'shop' },
                { label: 'Delivery & Payment', id: 'delivery' },
                { label: 'Partner Brands', id: 'brands' },
                { label: 'Pet Care Blog', id: 'blog' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="transition hover:text-tangerine-400"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-mint-300">
              Customer Care
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-mint-100/75">
              <li>Track Your Order</li>
              <li>30-Day Easy Returns</li>
              <li>Vet Consultation FAQ</li>
              <li>Terrarium Shipping Guide</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-[0.14em] text-mint-300">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-mint-100/75">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-tangerine-400 mt-0.5" />
                <span>Indiranagar, Bengaluru, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-tangerine-400" />
                <span>+91 80-4090-PAWS</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-tangerine-400" />
                <span>care@supertails.example</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-mint-50/12 pt-8 text-xs text-mint-100/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Supertails Pet Care Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>INR (₹)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

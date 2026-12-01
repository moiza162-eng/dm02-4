import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_LOGOS, PRODUCTS } from '../data/products';
import { RouteName } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  onNavigate: (route: RouteName) => void;
  onSelectProduct: (slug: string) => void;
}

const HERO_SPOTLIGHTS = PRODUCTS.filter((p) =>
  ['spare-seat', 'coffee-order', 'pet-person'].includes(p.slug)
);

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProduct }) => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const activeSpotlight = HERO_SPOTLIGHTS[spotlightIndex] || PRODUCTS[0];
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E9DDCF] bg-[#FFFCF7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#590D22] tracking-wide">
                Motto · You were saying?
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#24171A] leading-[1.1]">
                Heavyweight tees made to start the conversation.
              </h1>

              <p className="text-base sm:text-lg text-[#665559] leading-relaxed max-w-xl">
                Every Motto tee carries a quiet chest mark on the front and a hand-drawn prompt on
                the back — built for train platforms, coffee queues, record shops, and late nights.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors"
                >
                  <span>Shop the collection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-4 py-3 text-sm font-medium text-[#590D22] hover:underline underline-offset-4 transition-colors"
                >
                  About Motto
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden bg-[#EAE2D6] border border-[#E9DDCF]">
                <a
                  href={`#product/${activeSpotlight.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProduct(activeSpotlight.slug);
                  }}
                  className="block aspect-[4/3] w-full overflow-hidden"
                >
                  <img
                    src={activeSpotlight.image}
                    alt={`${activeSpotlight.name} front and back tee`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </a>
                <div className="bg-[#FFFCF7] border-t border-[#E9DDCF] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-[#665559]">
                      No. {activeSpotlight.number} · {activeSpotlight.colourway}
                    </div>
                    <div className="text-sm font-semibold text-[#24171A] mt-0.5">
                      {activeSpotlight.name} — “{activeSpotlight.quote}”
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_SPOTLIGHTS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                          idx === spotlightIndex
                            ? 'bg-[#590D22] text-[#FFFCF7]'
                            : 'bg-[#F4EDE3] text-[#590D22] hover:bg-[#E9DDCF]'
                        }`}
                      >
                        {item.number}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-14 sm:py-20 bg-[#FFFCF7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E9DDCF]">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24171A]">
                Featured editions
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#665559]">
                Six picks from the 16-piece collection. Front and back shown together.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('shop')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#590D22] hover:underline underline-offset-4 self-start sm:self-auto whitespace-nowrap"
            >
              <span>View all 16 tees</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story & Craftsmanship */}
      <section className="py-14 sm:py-20 bg-[#F4EDE3] border-t border-[#E9DDCF]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm aspect-square rounded-xl overflow-hidden border border-[#E9DDCF] bg-[#FFFCF7]">
                <img
                  src={BRAND_LOGOS.original}
                  alt="Motto — You were saying? brand emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#590D22]">
                Worn for the person standing behind you.
              </h2>
              <p className="text-base text-[#24171A]/85 leading-relaxed">
                Most graphic tees talk at the room. Motto prints the prompt on your back and keeps
                a simple chest mark up front, turning idle minutes on a platform or in a café queue
                into an easy hello.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#E9DDCF]">
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#590D22]">
                    280gsm organic jersey
                  </h3>
                  <p className="mt-1 text-sm text-[#665559]">
                    Combed ring-spun cotton with a relaxed, boxy drape and sturdy rib collar.
                  </p>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#590D22]">
                    Water-based print
                  </h3>
                  <p className="mt-1 text-sm text-[#665559]">
                    Soft-hand inks that settle into the weave rather than sitting like plastic.
                  </p>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#590D22]">
                    Designed in the UK
                  </h3>
                  <p className="mt-1 text-sm text-[#665559]">
                    Sixteen colourways and bespoke illustrations paired with editorial serif type.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
